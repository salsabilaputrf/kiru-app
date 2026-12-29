import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMockAdapter } from '../src/data/adapters/mock/mockAdapter.js';
import { createApiAdapter } from '../src/data/adapters/apiAdapter.js';
import { assertAdapter } from '../src/data/contract.js';
import { resolveDataConfig } from '../src/data/config.js';

const memory = () => {
    const m = new Map();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
};

async function setup(username = 'owner', storage = memory()) {
    let token = null;
    const api = createMockAdapter({ storage, getToken: () => token, delay: 0 });
    const loginAs = async (name, password = 'demo1234') => {
        const res = await api.auth.login({ username: name, password });
        token = res.data.accessToken;
        return res;
    };
    await loginAs(username);
    return { api, loginAs, storage };
}

const status = (code) => (err) => err.response.status === code;
const product = async (api, id) => (await api.products.list()).data.products.find((p) => p.id === id);
const qty = async (api, id, branch) => (await product(api, id)).stocks.find((s) => s.branchId === branch).qty;
const sale = (quantity, extra = {}) => ({ cash_amount: 10_000_000, items: [{ product_id: 'p1', product_unit_id: 'u1', quantity, ...extra }] });

test('kedua adapter memenuhi kontrak', async () => {
    assertAdapter((await setup()).api);
    assertAdapter(createApiAdapter({}));
});

test('konfigurasi: default mock, api wajib URL, nilai asing ditolak', () => {
    assert.equal(resolveDataConfig({}).mode, 'mock');
    assert.throws(() => resolveDataConfig({ VITE_DATA_MODE: 'api' }));
    assert.throws(() => resolveDataConfig({ VITE_DATA_MODE: 'live' }));
});

test('login salah ditolak', async () => {
    const { loginAs } = await setup();
    await assert.rejects(loginAs('owner', 'salah'), status(401));
});

test('harga kiriman pemanggil diabaikan', async () => {
    const { api } = await setup('kasir');
    const res = await api.transactions.create(sale(2, { unit_price: 0, multiplier: 0 }));
    assert.equal(res.data.subtotal, 8000);
    assert.equal(res.data.items[0].unit_name, 'Botol');
    assert.equal(await qty(api, 'p1', 'b1'), 118);
});

test('satuan milik produk lain ditolak', async () => {
    const { api } = await setup('kasir');
    await assert.rejects(api.transactions.create(sale(1, { product_unit_id: 'u3' })), status(422));
});

test('item ganda melebihi stok: ditolak dan rollback', async () => {
    const { api } = await setup('kasir');
    const item = sale(70).items[0];
    await assert.rejects(api.transactions.create({ cash_amount: 10_000_000, items: [item, item] }), status(422));
    assert.equal(await qty(api, 'p1', 'b1'), 120);
});

test('penjualan paralel tidak membuat stok minus', async () => {
    const { api } = await setup('kasir');
    const results = await Promise.allSettled(Array.from({ length: 8 }, () => api.transactions.create(sale(20))));
    assert.equal(results.filter((r) => r.status === 'fulfilled').length, 6);
    assert.equal(await qty(api, 'p1', 'b1'), 0);
});

test('RBAC dan isolasi cabang', async () => {
    const { api, loginAs } = await setup('kasir');
    await assert.rejects(api.stocks.add({ productId: 'p1', branchId: 'b1', qty: 5 }), status(403));
    await assert.rejects(api.categories.create({ name: 'X' }), status(403));
    await assert.rejects(api.reports.stats(), status(403)); // lihat catatan dashboard
    await assert.rejects(api.transactions.getById('t2'), status(404));
    await loginAs('admin');
    await assert.rejects(api.stocks.add({ productId: 'p1', branchId: 'b1', qty: 5 }), status(403));
    await api.stocks.add({ productId: 'p1', branchId: 'b2', qty: 5 });
    assert.equal(await qty(api, 'p1', 'b2'), 77);
});

test('CRUD produk dan kategori, edit produk yang sudah terjual', async () => {
    const { api } = await setup();
    const units = [{ unit_name: 'Botol', multiplier: 1, is_base_unit: true, purchase_price: 9999, selling_price: 12000 }];
    const before = (await api.reports.stats()).data.stats.profit;
    const updated = await api.products.update('p1', { name: 'Air Baru', categories: [], units });
    assert.equal(updated.data.units[0].id, 'u1');
    assert.deepEqual(updated.data.categories, []);
    assert.equal((await api.reports.stats()).data.stats.profit, before);
    await api.products.remove('p1');
    assert.equal(await product(api, 'p1'), undefined);
    assert.equal((await api.transactions.getById('t1')).data.items[0].product_name, 'Air Mineral 600ml');
    await api.categories.create({ name: 'Baru' });
    await assert.rejects(api.categories.create({ name: 'baru' }), status(409));
});

test('user: tambah, edit, duplikat, ganti password', async () => {
    const { api, loginAs } = await setup();
    const payload = { name: 'Budi', email: 'budi@demo.test', username: 'budi', role: 'kasir', branch: 'Branch B', password: 'rahasia123' };
    const created = await api.users.create(payload);
    await assert.rejects(api.users.create(payload), status(409));
    await api.users.update(created.data.user.id, { name: 'Budi S' });
    await loginAs('budi', 'rahasia123');
    await api.auth.changePassword({ oldPassword: 'rahasia123', newPassword: 'rahasia456' });
    await loginAs('budi', 'rahasia456');
});

test('search, sort, pagination', async () => {
    const { api } = await setup();
    const res = await api.products.list({ sortBy: 'name', order: 'desc', page: 2, limit: 3 });
    assert.equal(res.data.pagination.totalPages, 2);
    assert.equal(res.data.products[0].name, 'Air Mineral 600ml');
    assert.equal((await api.products.list({ search: 'pulpen' })).data.products.length, 1);
});

test('void mengembalikan stok, hanya sekali', async () => {
    const { api } = await setup();
    await api.transactions.void('t1');
    assert.equal(await qty(api, 'p1', 'b1'), 123);
    await assert.rejects(api.transactions.void('t1'), status(409));
});

test('data bertahan antar instance (simulasi refresh)', async () => {
    const first = await setup();
    await first.api.categories.create({ name: 'Persisten' });
    const second = await setup('owner', first.storage);
    assert.ok((await second.api.categories.list()).data.categories.some((c) => c.name === 'Persisten'));
});
import { fail } from '../../errors.js';
import { createSeed } from './seed.js';
import { createStore } from './store.js';
import { applyQuery } from './query.js';

const TOKEN_PREFIX = 'mock.';
const ok = (message, data) => ({ success: true, message, data });
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
const round2 = (n) => Math.round(n * 100) / 100;
const sum = (list, fn) => list.reduce((acc, x) => acc + fn(x), 0);
const jakartaDate = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
const rupiah = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;

function text(value, label) {
    const v = String(value ?? '').trim();
    if (!v) fail(422, `${label} wajib diisi`);
    return v;
}

function checkPassword(pw) {
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pw ?? '')) {
        fail(422, 'Password minimal 8 karakter, berisi huruf dan angka');
    }
}

export function createMockAdapter({
    storage,
    getToken,
    delay = 150,
    seed = createSeed,
    newId = () => globalThis.crypto.randomUUID(),
}) {
    const store = createStore(storage, seed);
    const wait = () => new Promise((resolve) => setTimeout(resolve, delay));

    const currentUser = (db) => {
        const token = getToken() ?? '';
        const user = db.users.find((u) => token === TOKEN_PREFIX + u.id);
        if (!user || user.status !== 'active') fail(401, 'Sesi tidak valid, silakan login ulang');
        return user;
    };

    /** Semua operasi terproteksi lewat sini: delay, sesi, role, persistensi. */
    const guard = (roles, work, { write = false } = {}) => async (...args) => {
        await wait();
        const run = (db) => {
            const user = currentUser(db);
            if (roles && !roles.includes(user.role)) fail(403, 'Akses ditolak');
            return work(db, user, ...args);
        };
        return write ? store.transact(run) : run(store.read());
    };
    const read = (roles, work) => guard(roles, work);
    const write = (roles, work) => guard(roles, work, { write: true });
    const MANAGER = ['owner', 'admin'];
    const OWNER = ['owner'];

    const scopedBranch = (user) => (user.role === 'owner' ? null : user.branchId);
    const inScope = (user) => (x) => !scopedBranch(user) || x.branchId === user.branchId;
    const branchOf = (db, id) => db.branches.find((b) => b.id === id);
    const find = (list, id, label) => list.find((x) => x.id === id) ?? fail(404, `${label} tidak ditemukan`);
    const activeProducts = (db) => db.products.filter((p) => !p.deletedAt);

    const toUser = (db, u) => ({
        id: u.id, name: u.name, email: u.email, username: u.username, role: u.role,
        branch: branchOf(db, u.branchId)?.name, status: u.status,
        lastLoginAt: u.lastLoginAt, createdAt: u.createdAt,
    });

    const toProduct = (db, p) => ({
        id: p.id,
        name: p.name,
        categories: db.categories.filter((c) => p.categoryIds.includes(c.id)),
        units: p.units.map((u) => ({
            id: u.id, name: u.name, multiplier: u.multiplier, isBase: u.isBase,
            price: { purchase: u.purchase, selling: u.selling },
        })),
        stocks: Object.entries(p.stock).map(([branchId, qty]) => ({
            id: `${p.id}-${branchId}`, branchId, branchName: branchOf(db, branchId)?.name, qty,
        })),
        updatedAt: p.updatedAt,
    });

    const toSale = (db, t, cash = null) => {
        const items = t.items.map((i) => ({
            id: i.id, transaction_id: t.id, product_id: i.productId, product_name: i.productName,
            product_unit_id: i.unitId, unit_name: i.unitName, quantity: i.quantity,
            unit_price: i.unitPrice, subtotal: i.quantity * i.unitPrice,
        }));
        const subtotal = sum(items, (i) => i.subtotal);
        const branch = branchOf(db, t.branchId);
        return {
            id: t.id, branch_id: t.branchId, branch_name: branch?.name, branch_address: branch?.location,
            user_id: t.userId, cashier_name: db.users.find((u) => u.id === t.userId)?.name,
            transaction_date: t.date, voided_at: t.voidedAt, subtotal, subtotal_label: rupiah(subtotal),
            total_items: items.length, items,
            ...(cash !== null && { cash_amount: cash, change_amount: cash - subtotal }),
        };
    };

    const sales = (db, user) => db.transactions
        .filter((t) => !t.voidedAt)
        .filter(inScope(user))
        .sort((a, b) => b.date.localeCompare(a.date));

    function productInput(db, payload, existing) {
        const name = text(payload.name, 'Nama produk');
        const raw = payload.units ?? [];
        if (!raw.length) fail(422, 'Minimal satu satuan harus diisi');
        if (raw.filter((u) => u.is_base_unit).length !== 1) fail(422, 'Harus ada tepat satu satuan dasar');

        const units = raw.map((u) => {
            const unitName = text(u.unit_name, 'Nama satuan');
            const multiplier = u.is_base_unit ? 1 : Number(u.multiplier);
            const purchase = Number(u.purchase_price ?? 0);
            const selling = Number(u.selling_price ?? 0);
            if (!(multiplier >= 1)) fail(422, 'Multiplier minimal 1');
            if (!(purchase >= 0) || !(selling >= 0)) fail(422, 'Harga tidak boleh negatif');
            // Form tidak mengirim id satuan, jadi cocokkan lewat nama agar id tetap stabil.
            const old = existing?.units.find((x) => x.id === u.id || same(x.name, unitName));
            return { id: old?.id ?? newId(), name: unitName, multiplier, isBase: Boolean(u.is_base_unit), purchase, selling };
        });
        if (new Set(units.map((u) => u.name.toLowerCase())).size !== units.length) {
            fail(422, 'Nama satuan tidak boleh sama');
        }

        const categoryIds = payload.categories ?? [];
        categoryIds.forEach((id) => find(db.categories, id, 'Kategori'));
        return { name, units, categoryIds, updatedAt: new Date().toISOString() };
    }

    function categoryName(db, payload, ignoreId) {
        const name = text(payload.name, 'Nama kategori');
        if (db.categories.some((c) => c.id !== ignoreId && same(c.name, name))) {
            fail(409, `Kategori "${name}" sudah ada`);
        }
        return name;
    }

    function userInput(db, payload, existing) {
        const next = { ...existing };
        for (const [field, label] of [['name', 'Nama'], ['email', 'Email'], ['username', 'Username']]) {
            next[field] = text(payload[field] ?? existing?.[field], label);
        }
        if (!/^\S+@\S+\.\S+$/.test(next.email)) fail(422, 'Format email tidak valid');
        const taken = (field) => db.users.some((u) => u.id !== existing?.id && same(u[field], next[field]));
        if (taken('email')) fail(409, 'Email sudah terdaftar');
        if (taken('username')) fail(409, 'Username sudah terdaftar');

        const roleName = payload.role ?? existing?.role;
        if (!db.roles.some((r) => r.role_name === roleName)) fail(422, 'Role tidak valid');
        next.role = roleName;
        next.branchId = payload.branch
            ? (db.branches.find((b) => b.name === payload.branch)?.id ?? fail(422, 'Cabang tidak valid'))
            : (existing?.branchId ?? fail(422, 'Cabang wajib diisi'));
        next.status = payload.status ?? existing?.status ?? 'active';
        if (!['active', 'inactive', 'banned'].includes(next.status)) fail(422, 'Status tidak valid');
        if (payload.password || !existing) {
            checkPassword(payload.password);
            next.password = payload.password;
        }
        return next;
    }

    return {
        reset: store.reset,
        auth: {
            async login({ username, password }) {
                await wait();
                return store.transact((db) => {
                    const user = db.users.find((u) => u.username === username && u.password === password);
                    if (!user) fail(401, 'Username atau password salah');
                    if (user.status !== 'active') fail(403, 'Akun anda ditangguhkan atau tidak aktif');
                    user.lastLoginAt = new Date().toISOString();
                    const branch = branchOf(db, user.branchId);
                    return ok('Login berhasil', {
                        accessToken: TOKEN_PREFIX + user.id,
                        user: {
                            ...toUser(db, user), branch_id: user.branchId,
                            branchLocation: branch?.location, joinDate: user.createdAt,
                        },
                    });
                });
            },
            changePassword: write(null, (db, user, { oldPassword, newPassword }) => {
                if (oldPassword !== user.password) fail(400, 'Password lama salah');
                if (newPassword === oldPassword) fail(422, 'Password baru tidak boleh sama');
                checkPassword(newPassword);
                user.password = newPassword;
                return ok('Password berhasil diperbarui');
            }),
        },
        products: {
            list: read(null, (db, _user, params) => {
                const q = applyQuery(activeProducts(db).map((p) => toProduct(db, p)), params, ['name']);
                return ok('Data produk berhasil diambil', { products: q.rows, pagination: q.pagination });
            }),
            create: write(MANAGER, (db, _user, payload) => {
                const product = { id: newId(), stock: {}, deletedAt: null, ...productInput(db, payload) };
                db.products.unshift(product);
                return ok('Produk berhasil dibuat', toProduct(db, product));
            }),
            update: write(MANAGER, (db, _user, id, payload) => {
                const product = find(activeProducts(db), id, 'Produk');
                Object.assign(product, productInput(db, payload, product));
                return ok('Produk berhasil diperbarui', toProduct(db, product));
            }),
            remove: write(OWNER, (db, _user, id) => {
                find(activeProducts(db), id, 'Produk').deletedAt = new Date().toISOString();
                return ok('Berhasil menghapus produk');
            }),
        },
        stocks: {
            add: write(MANAGER, (db, user, { productId, branchId, qty }) => {
                if (scopedBranch(user) && branchId !== user.branchId) fail(403, 'Akses cabang ditolak');
                if (!branchOf(db, branchId)) fail(404, 'Cabang tidak ditemukan');
                const amount = Number(qty);
                if (!(amount >= 1)) fail(422, 'Jumlah stok minimal 1');
                const product = find(activeProducts(db), productId, 'Produk');
                product.stock[branchId] = round2((product.stock[branchId] ?? 0) + amount);
                product.updatedAt = new Date().toISOString();
                return ok('Stok berhasil diperbarui');
            }),
        },
        categories: {
            list: read(null, (db, _user, params) => {
                const rows = db.categories.map((c) => ({
                    ...c, productCount: activeProducts(db).filter((p) => p.categoryIds.includes(c.id)).length,
                }));
                const q = applyQuery(rows, params, ['name']);
                return ok('Berhasil mengambil data categories', { categories: q.rows, pagination: q.pagination });
            }),
            create: write(MANAGER, (db, _user, payload) => {
                db.categories.push({ id: newId(), name: categoryName(db, payload) });
                return ok('Berhasil membuat kategori baru');
            }),
            update: write(MANAGER, (db, _user, id, payload) => {
                const category = find(db.categories, id, 'Kategori');
                category.name = categoryName(db, payload, id);
                return ok('Berhasil memperbarui kategori', { category });
            }),
            remove: write(MANAGER, (db, _user, id) => {
                find(db.categories, id, 'Kategori');
                db.categories = db.categories.filter((c) => c.id !== id);
                db.products.forEach((p) => { p.categoryIds = p.categoryIds.filter((c) => c !== id); });
                return ok('Berhasil menghapus kategori');
            }),
        },
        branches: { list: read(null, (db) => ok('Berhasil', { branches: db.branches })) },
        roles: { list: read(null, (db) => ok('Berhasil', { roles: db.roles })) },
        users: {
            list: read(OWNER, (db, _user, params) => {
                const q = applyQuery(db.users.map((u) => toUser(db, u)), params, ['name', 'email', 'branch', 'role']);
                return ok('Data user berhasil diambil', { users: q.rows, pagination: q.pagination });
            }),
            create: write(OWNER, (db, _user, payload) => {
                const created = { ...userInput(db, payload), id: newId(), createdAt: new Date().toISOString(), lastLoginAt: null };
                db.users.push(created);
                return ok('User berhasil dibuat', { user: toUser(db, created) });
            }),
            update: write(OWNER, (db, actor, id, payload) => {
                const target = find(db.users, id, 'User');
                const next = userInput(db, payload, target);
                if (target.id === actor.id && (next.role !== 'owner' || next.status !== 'active')) {
                    fail(422, 'Tidak bisa menurunkan atau menonaktifkan akun sendiri');
                }
                Object.assign(target, next);
                return ok('Data user berhasil di update', { user: toUser(db, target) });
            }),
        },
        transactions: {
            list: read(null, (db, user, params = {}) => {
                let rows = sales(db, user).map((t) => toSale(db, t));
                if (params.branch_id) rows = rows.filter((r) => r.branch_id === params.branch_id);
                const q = applyQuery(rows, params, ['cashier_name', 'branch_name', 'id']);
                return ok('Data transaksi berhasil diambil', { transactions: q.rows, pagination: q.pagination });
            }),
            getById: read(null, (db, user, id) => {
                const t = find(db.transactions.filter(inScope(user)), id, 'Transaksi');
                return ok('Detail transaksi berhasil diambil', toSale(db, t));
            }),
            create: write(null, (db, user, { items = [], cash_amount }) => {
                if (!items.length) fail(422, 'Minimal ada 1 item transaksi');
                const id = newId();
                const lines = items.map((item, index) => {
                    const product = find(activeProducts(db), item.product_id, 'Produk');
                    const unit = product.units.find((u) => u.id === item.product_unit_id)
                        ?? fail(422, 'Satuan tidak cocok dengan produk');
                    const quantity = Number(item.quantity);
                    if (!(quantity > 0)) fail(422, 'Jumlah harus lebih dari 0');
                    const need = round2(quantity * unit.multiplier);
                    const available = product.stock[user.branchId] ?? 0;
                    if (available < need) fail(422, `Stok ${product.name} tidak mencukupi (tersedia ${available})`);
                    product.stock[user.branchId] = round2(available - need);
                    // Harga dan multiplier diambil dari data, bukan dari pemanggil.
                    return {
                        id: `${id}-${index + 1}`, productId: product.id, productName: product.name,
                        unitId: unit.id, unitName: unit.name, multiplier: unit.multiplier,
                        quantity, unitPrice: unit.selling, purchasePrice: unit.purchase,
                    };
                });
                const total = sum(lines, (l) => l.quantity * l.unitPrice);
                const cash = Number(cash_amount);
                if (!(cash >= total)) fail(422, `Uang tunai tidak mencukupi. Total: ${rupiah(total)}`);
                const trx = { id, branchId: user.branchId, userId: user.id, date: new Date().toISOString(), voidedAt: null, items: lines };
                db.transactions.push(trx);
                return ok('Transaksi berhasil disimpan', toSale(db, trx, cash));
            }),
            void: write(OWNER, (db, _user, id) => {
                const trx = find(db.transactions, id, 'Transaksi');
                if (trx.voidedAt) fail(409, 'Transaksi sudah dibatalkan');
                trx.voidedAt = new Date().toISOString();
                for (const line of trx.items) {
                    const product = db.products.find((p) => p.id === line.productId);
                    product.stock[trx.branchId] = round2((product.stock[trx.branchId] ?? 0) + line.quantity * line.multiplier);
                }
                return ok('Transaksi dibatalkan');
            }),
        },
        reports: {
            stats: read(MANAGER, (db, user, { month } = {}) => {
                const target = month || jakartaDate(new Date()).slice(0, 7);
                const lines = sales(db, user)
                    .filter((t) => jakartaDate(t.date).startsWith(target))
                    .flatMap((t) => t.items);
                const omzet = sum(lines, (l) => l.quantity * l.unitPrice);
                const profit = omzet - sum(lines, (l) => l.quantity * l.purchasePrice);
                return ok('Berhasil mengambil statistik finansial', { stats: { omzet, profit } });
            }),
            transactions: read(null, (db, user) => {
                const today = jakartaDate(new Date());
                const rows = sales(db, user)
                    .filter((t) => user.role !== 'kasir' || jakartaDate(t.date) === today)
                    .map((t) => ({
                        transaction_id: t.id,
                        transaction_date: t.date,
                        branch_name: branchOf(db, t.branchId)?.name,
                        cashier_name: db.users.find((u) => u.id === t.userId)?.name,
                        total_amount: sum(t.items, (l) => l.quantity * l.unitPrice),
                        total_items: sum(t.items, (l) => l.quantity),
                    }));
                return ok('Berhasil mengambil riwayat transaksi', { transactions: rows });
            }),
            lowStock: read(MANAGER, (db, user) => {
                const rows = activeProducts(db).flatMap((p) => Object.entries(p.stock)
                    .filter(([branchId, qty]) => qty <= 5 && inScope(user)({ branchId }))
                    .map(([branchId, qty]) => ({
                        branch_id: branchId, branch_name: branchOf(db, branchId)?.name, product_name: p.name,
                        current_stock: qty, base_unit: p.units.find((u) => u.isBase)?.name,
                    })));
                return ok('Berhasil mengambil data stok menipis', { lowStock: rows });
            }),
            stockLogs: read(MANAGER, (db, user) => {
                const rows = activeProducts(db).flatMap((p) => Object.entries(p.stock)
                    .filter(([branchId]) => inScope(user)({ branchId }))
                    .map(([branchId, qty]) => ({
                        product_name: p.name, branch_name: branchOf(db, branchId)?.name, stock_qty: qty,
                        selling_price: p.units.find((u) => u.isBase)?.selling, last_update: p.updatedAt,
                    })))
                    .sort((a, b) => b.last_update.localeCompare(a.last_update))
                    .slice(0, 20);
                return ok('Berhasil mengambil log mutasi stok', { stockLogs: rows });
            }),
            branchPerformance: read(OWNER, (db, user, { month } = {}) => {
                const target = month || jakartaDate(new Date()).slice(0, 7);
                const reports = db.branches.map((b) => {
                    const lines = sales(db, user)
                        .filter((t) => t.branchId === b.id && jakartaDate(t.date).startsWith(target))
                        .flatMap((t) => t.items);
                    const revenue = sum(lines, (l) => l.quantity * l.unitPrice);
                    const cost = sum(lines, (l) => l.quantity * l.purchasePrice);
                    return { branch_name: b.name, total_revenue: revenue, total_cost_basis: cost, gross_profit: revenue - cost };
                });
                return ok('Berhasil mengambil laporan performa cabang', { reports });
            }),
        },
    };
}
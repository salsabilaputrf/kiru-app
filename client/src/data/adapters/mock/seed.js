// Mengubah seedData.js (mengacu pada nama) menjadi bentuk database mock (mengacu pada id).
import {
    branchesData, rolesData, categoriesData, usersData,
    productsData, stocksData, transactionsData,
} from './seedData.js';

export const SEED_VERSION = 3;

const DAY = 86_400_000;

/** Geser per hari penuh agar transaksi terbaru jatuh pada hari ini (jam tetap). */
function dateShifter(now) {
    const jakartaDay = (ms) => Math.floor((ms + 7 * 3_600_000) / DAY);
    const latest = Math.max(...transactionsData.map((t) => Date.parse(t.transaction_date)));
    const offset = (jakartaDay(now.getTime()) - jakartaDay(latest)) * DAY;
    return (iso) => new Date(Date.parse(iso) + offset).toISOString();
}

function indexBy(list, key, label) {
    const map = new Map(list.map((x) => [x[key], x]));
    return (value) => {
        const found = map.get(value);
        if (!found) throw new Error(`Seed: ${label} "${value}" tidak ditemukan`);
        return found;
    };
}

export function createSeed(now = new Date()) {
    const shift = dateShifter(now);
    const createdAt = shift('2025-12-01T00:00:00Z');

    const branches = branchesData.map((b, i) => ({ id: `b${i + 1}`, ...b }));
    const roles = rolesData.map((r, i) => ({ id: `r${i + 1}`, ...r }));
    const categories = categoriesData.map((c, i) => ({ id: `c${i + 1}`, ...c }));
    const branch = indexBy(branches, 'name', 'cabang');
    const category = indexBy(categories, 'name', 'kategori');

    const users = usersData.map(({ roleName, branchName, ...u }, i) => ({
        id: `s${i + 1}`, ...u, role: roleName, branchId: branch(branchName).id,
        createdAt, lastLoginAt: null,
    }));
    const user = indexBy(users, 'username', 'user');

    const products = productsData.map((p, i) => ({
        id: `p${i + 1}`,
        name: p.name,
        categoryIds: [category(p.cat).id],
        units: p.units.map((u, j) => ({
            id: `p${i + 1}-u${j + 1}`, name: u.unit_name, multiplier: u.multiplier,
            isBase: u.is_base_unit, purchase: u.purchase_price, selling: u.selling_price,
        })),
        stock: {},
        // Produk nonaktif disembunyikan, tetapi riwayat transaksinya tetap ada.
        deletedAt: p.is_active ? null : createdAt,
        updatedAt: createdAt,
    }));
    const product = indexBy(products, 'name', 'produk');

    for (const s of stocksData) {
        product(s.productName).stock[branch(s.branchName).id] = s.quantity;
    }

    const transactions = transactionsData.map((t, i) => ({
        id: `t${i + 1}`,
        branchId: branch(t.branchName).id,
        userId: user(t.userName).id,
        date: shift(t.transaction_date),
        voidedAt: t.status === 'void' ? shift(t.cancelled_at) : null,
        cancelReason: t.cancel_reason,
        items: t.items.map((item, j) => {
            const p = product(item.productName);
            const unit = p.units.find((u) => u.name === item.unitName);
            if (!unit) throw new Error(`Seed: satuan "${item.unitName}" tidak ada di ${p.name}`);
            return {
                id: `t${i + 1}-${j + 1}`, productId: p.id, productName: p.name,
                unitId: unit.id, unitName: unit.name, multiplier: unit.multiplier,
                quantity: item.quantity, unitPrice: item.unit_price, purchasePrice: item.purchase_price,
            };
        }),
    }));

    return { version: SEED_VERSION, branches, roles, categories, users, products, transactions };
}


// // Data DEMO. Jangan memakai password asli: tersimpan polos di localStorage browser.
// export function createSeed(now = new Date()) {
//     const at = (hoursAgo) => new Date(now.getTime() - hoursAgo * 3600_000).toISOString();
//     const unit = (id, name, multiplier, isBase, purchase, selling) =>
//         ({ id, name, multiplier, isBase, purchase, selling });
//     const user = (id, name, username, role, branchId) => ({
//         id, name, username, email: `${username}@demo.test`, password: 'demo1234',
//         role, branchId, status: 'active', createdAt: at(720), lastLoginAt: null,
//     });
//     const product = (id, name, categoryIds, units, a, b) => ({
//         id, name, categoryIds, units, stock: { b1: a, b2: b }, deletedAt: null, updatedAt: at(48),
//     });

//     const products = [
//         product('p1', 'Air Mineral 600ml', ['c1'], [unit('u1', 'Botol', 1, true, 2500, 4000), unit('u2', 'Dus', 24, false, 55000, 85000)], 120, 72),
//         product('p2', 'Teh Botol 350ml', ['c1'], [unit('u3', 'Botol', 1, true, 3500, 5000)], 40, 4),
//         product('p3', 'Keripik Singkong', ['c2'], [unit('u4', 'Bungkus', 1, true, 6000, 9000)], 30, 25),
//         product('p4', 'Pulpen Hitam', ['c3'], [unit('u5', 'Pcs', 1, true, 2000, 3500), unit('u6', 'Lusin', 12, false, 22000, 36000)], 60, 3),
//     ];

//     const sale = (id, branchId, userId, hoursAgo, productId, unitId, quantity) => {
//         const p = products.find((x) => x.id === productId);
//         const u = p.units.find((x) => x.id === unitId);
//         return {
//             id, branchId, userId, date: at(hoursAgo), voidedAt: null,
//             items: [{
//                 id: `${id}-1`, productId, productName: p.name, unitId, unitName: u.name,
//                 multiplier: u.multiplier, quantity, unitPrice: u.selling, purchasePrice: u.purchase,
//             }],
//         };
//     };

//     return {
//         version: 1,
//         branches: [
//             { id: 'b1', name: 'Branch A', location: 'Jakarta', is_active: true },
//             { id: 'b2', name: 'Branch B', location: 'Bandung', is_active: true },
//         ],
//         roles: [{ id: 'r1', role_name: 'owner' }, { id: 'r2', role_name: 'admin' }, { id: 'r3', role_name: 'kasir' }],
//         categories: [{ id: 'c1', name: 'Minuman' }, { id: 'c2', name: 'Makanan Ringan' }, { id: 'c3', name: 'Alat Tulis' }],
//         users: [
//             user('s1', 'Demo Owner', 'owner', 'owner', 'b1'),
//             user('s2', 'Demo Admin B', 'admin', 'admin', 'b2'),
//             user('s3', 'Demo Kasir A', 'kasir', 'kasir', 'b1'),
//         ],
//         products,
//         transactions: [
//             sale('t1', 'b1', 's3', 1, 'p1', 'u1', 3),
//             sale('t2', 'b2', 's2', 2, 'p3', 'u4', 2),
//             sale('t3', 'b1', 's3', 30, 'p4', 'u6', 1),
//         ],
//     };
// }
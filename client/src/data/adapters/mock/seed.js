// Data DEMO. Jangan memakai password asli: tersimpan polos di localStorage browser.
export function createSeed(now = new Date()) {
    const at = (hoursAgo) => new Date(now.getTime() - hoursAgo * 3600_000).toISOString();
    const unit = (id, name, multiplier, isBase, purchase, selling) =>
        ({ id, name, multiplier, isBase, purchase, selling });
    const user = (id, name, username, role, branchId) => ({
        id, name, username, email: `${username}@demo.test`, password: 'demo1234',
        role, branchId, status: 'active', createdAt: at(720), lastLoginAt: null,
    });
    const product = (id, name, categoryIds, units, a, b) => ({
        id, name, categoryIds, units, stock: { b1: a, b2: b }, deletedAt: null, updatedAt: at(48),
    });

    const products = [
        product('p1', 'Air Mineral 600ml', ['c1'], [unit('u1', 'Botol', 1, true, 2500, 4000), unit('u2', 'Dus', 24, false, 55000, 85000)], 120, 72),
        product('p2', 'Teh Botol 350ml', ['c1'], [unit('u3', 'Botol', 1, true, 3500, 5000)], 40, 4),
        product('p3', 'Keripik Singkong', ['c2'], [unit('u4', 'Bungkus', 1, true, 6000, 9000)], 30, 25),
        product('p4', 'Pulpen Hitam', ['c3'], [unit('u5', 'Pcs', 1, true, 2000, 3500), unit('u6', 'Lusin', 12, false, 22000, 36000)], 60, 3),
    ];

    const sale = (id, branchId, userId, hoursAgo, productId, unitId, quantity) => {
        const p = products.find((x) => x.id === productId);
        const u = p.units.find((x) => x.id === unitId);
        return {
            id, branchId, userId, date: at(hoursAgo), voidedAt: null,
            items: [{
                id: `${id}-1`, productId, productName: p.name, unitId, unitName: u.name,
                multiplier: u.multiplier, quantity, unitPrice: u.selling, purchasePrice: u.purchase,
            }],
        };
    };

    return {
        version: 1,
        branches: [
            { id: 'b1', name: 'Branch A', location: 'Jakarta', is_active: true },
            { id: 'b2', name: 'Branch B', location: 'Bandung', is_active: true },
        ],
        roles: [{ id: 'r1', role_name: 'owner' }, { id: 'r2', role_name: 'admin' }, { id: 'r3', role_name: 'kasir' }],
        categories: [{ id: 'c1', name: 'Minuman' }, { id: 'c2', name: 'Makanan Ringan' }, { id: 'c3', name: 'Alat Tulis' }],
        users: [
            user('s1', 'Demo Owner', 'owner', 'owner', 'b1'),
            user('s2', 'Demo Admin B', 'admin', 'admin', 'b2'),
            user('s3', 'Demo Kasir A', 'kasir', 'kasir', 'b1'),
        ],
        products,
        transactions: [
            sale('t1', 'b1', 's3', 1, 'p1', 'u1', 3),
            sale('t2', 'b2', 's2', 2, 'p3', 'u4', 2),
            sale('t3', 'b1', 's3', 30, 'p4', 'u6', 1),
        ],
    };
}
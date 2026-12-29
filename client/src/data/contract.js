/**
 * Kontrak adapter. Semua method async dan mengembalikan
 * { success: boolean, message: string, data?: object }.
 * Gagal = throw error dengan `response.status` dan `response.data.message`.
 *
 * @typedef {{ search?: string, sortBy?: string, order?: 'asc'|'desc', page?: number, limit?: number }} ListParams
 * @typedef {{ product_id: string, product_unit_id: string, quantity: number }} SaleItem
 * @typedef {{ cash_amount: number, items: SaleItem[] }} SalePayload
 * @typedef {{ productId: string, branchId: string, qty: number }} StockPayload
 */
export const CONTRACT = {
    auth: ['login', 'changePassword'],
    products: ['list', 'create', 'update', 'remove'],
    stocks: ['add'],
    categories: ['list', 'create', 'update', 'remove'],
    branches: ['list'],
    roles: ['list'],
    users: ['list', 'create', 'update'],
    transactions: ['list', 'getById', 'create', 'void'],
    reports: ['stats', 'transactions', 'lowStock', 'stockLogs', 'branchPerformance'],
};

export function assertAdapter(adapter) {
    for (const [group, methods] of Object.entries(CONTRACT)) {
        for (const method of methods) {
            if (typeof adapter[group]?.[method] !== 'function') {
                throw new Error(`Adapter tidak mengimplementasikan ${group}.${method}`);
            }
        }
    }
    return adapter;
}
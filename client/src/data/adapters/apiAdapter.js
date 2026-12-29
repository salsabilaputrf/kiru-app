/** Adapter backend asli. `http` adalah instance Axios. */
export function createApiAdapter(http) {
    const call = async (method, url, { data, params } = {}) =>
        (await http.request({ method, url, data, params })).data;
    const get = (url) => (params) => call('get', url, { params });

    return {
        auth: {
            login: (data) => call('post', '/auth/login', { data }),
            changePassword: (data) => call('put', '/users/change-password', { data }),
        },
        products: {
            list: get('/products'),
            create: (data) => call('post', '/products', { data }),
            update: (id, data) => call('put', `/products/${id}`, { data }),
            remove: (id) => call('delete', `/products/${id}`),
        },
        stocks: { add: (data) => call('post', '/stocks', { data }) },
        categories: {
            list: get('/categories'),
            create: (data) => call('post', '/categories', { data }),
            update: (id, data) => call('put', `/categories/${id}`, { data }),
            remove: (id) => call('delete', `/categories/${id}`),
        },
        branches: { list: get('/branches') },
        roles: { list: get('/roles') },
        users: {
            list: get('/users'),
            create: (data) => call('post', '/users', { data }),
            update: (id, data) => call('put', `/users/${id}`, { data }),
        },
        transactions: {
            list: get('/transactions'),
            getById: (id) => call('get', `/transactions/${id}`),
            create: (data) => call('post', '/transactions', { data }),
            // ASUMSI: endpoint ini belum ada di backend (commit b8c0670).
            void: (id) => call('put', `/transactions/${id}/void`),
        },
        reports: {
            stats: get('/reports/stats'),
            transactions: get('/reports/transactions'),
            lowStock: get('/reports/low-stock'),
            stockLogs: get('/reports/stock-logs'),
            branchPerformance: get('/reports/branch-reports'),
        },
    };
}
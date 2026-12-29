import axios from 'axios';

export function createHttpClient(baseURL, onUnauthorized) {
    const http = axios.create({ baseURL, timeout: 15000 });

    http.interceptors.request.use((config) => {
        const token = localStorage.getItem('access_token');
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    });

    http.interceptors.response.use(
        (response) => response,
        (error) => {
            if (!error.response) {
                error.message = error.code === 'ECONNABORTED' ? 'Server terlalu lama merespons' : 'Tidak dapat terhubung ke server';
            } else if (error.response.status === 401 && !error.config?.url?.includes('/auth/login')) {
                onUnauthorized();
            }
            return Promise.reject(error);
        },
    );
    return http;
}
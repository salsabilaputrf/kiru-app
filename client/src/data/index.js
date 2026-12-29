/** Satu-satunya tempat adapter dipilih. UI tidak boleh mengimpor file di folder adapters. */
import { resolveDataConfig } from './config.js';
import { assertAdapter } from './contract.js';
import { createApiAdapter } from './adapters/apiAdapter.js';
import { createMockAdapter } from './adapters/mock/mockAdapter.js';
import { createHttpClient } from './http.js';

const config = resolveDataConfig(import.meta.env);
const loginPath = `${import.meta.env.BASE_URL}login`;

function endSession() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_detail');
    if (window.location.pathname !== loginPath) window.location.href = loginPath;
}

export const data = assertAdapter(
    config.mode === 'api'
        ? createApiAdapter(createHttpClient(config.baseURL, endSession))
        : createMockAdapter({ storage: localStorage, getToken: () => localStorage.getItem('access_token') }),
);
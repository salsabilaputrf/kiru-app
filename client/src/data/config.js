const MODES = ['mock', 'api'];

/** Default `mock`. Nilai salah langsung gagal: tidak ada fallback diam-diam. */
export function resolveDataConfig(env = {}) {
    const mode = (env.VITE_DATA_MODE || 'mock').trim();
    const baseURL = (env.VITE_API_BASE_URL || '').trim();

    if (!MODES.includes(mode)) {
        throw new Error(`VITE_DATA_MODE tidak valid: "${mode}" (pilih ${MODES.join(' / ')})`);
    }
    if (mode === 'api' && !baseURL) {
        throw new Error('VITE_API_BASE_URL wajib diisi saat VITE_DATA_MODE=api');
    }
    return { mode, baseURL };
}
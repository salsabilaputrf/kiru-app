export function applyQuery(rows, params = {}, searchFields = []) {
    const { search = '', sortBy, order = 'asc', page = 1, limit } = params;
    const term = search.trim().toLowerCase();
    let out = term
        ? rows.filter((r) => searchFields.some((f) => String(r[f] ?? '').toLowerCase().includes(term)))
        : [...rows];

    if (sortBy) {
        const dir = order === 'desc' ? -1 : 1;
        out.sort((a, b) => dir * String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? ''), 'id', { numeric: true }));
    }

    const total = out.length;
    const size = Math.max(1, Number(limit) || total || 1);
    const current = Math.max(1, Number(page) || 1);
    return {
        rows: out.slice((current - 1) * size, current * size),
        pagination: { total, page: current, limit: size, totalPages: Math.ceil(total / size) },
    };
}
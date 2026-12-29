import { SEED_VERSION } from './seed.js';

const KEY = 'kiru_mock_db_v2';

/** Persistensi dengan "transaksi": perubahan disimpan hanya jika seluruh operasi sukses. */
export function createStore(storage, seed) {
    const read = () => {
        const raw = storage.getItem(KEY);
        if (raw) {
            try {
                const db = JSON.parse(raw);
                if (db.version === SEED_VERSION) return db;
            } catch { /* data rusak: seed ulang */ }
        }
        const db = seed();
        storage.setItem(KEY, JSON.stringify(db));
        return db;
    };

    return {
        read,
        transact(work) {
            const db = read();
            const result = work(db);
            storage.setItem(KEY, JSON.stringify(db));
            return result;
        },
        reset: () => storage.removeItem(KEY),
    };
}


// const KEY = 'kiru_mock_db_v1';

// /** Persistensi dengan "transaksi": perubahan disimpan hanya jika seluruh operasi sukses. */
// export function createStore(storage, seed) {
//     const read = () => {
//         const raw = storage.getItem(KEY);
//         if (raw) {
//             try {
//                 const db = JSON.parse(raw);
//                 if (db.version === 1) return db;
//             } catch { /* data rusak: seed ulang */ }
//         }
//         const db = seed();
//         storage.setItem(KEY, JSON.stringify(db));
//         return db;
//     };

//     return {
//         read,
//         transact(work) {
//             const db = read();
//             const result = work(db);
//             storage.setItem(KEY, JSON.stringify(db));
//             return result;
//         },
//         reset: () => storage.removeItem(KEY),
//     };
// }
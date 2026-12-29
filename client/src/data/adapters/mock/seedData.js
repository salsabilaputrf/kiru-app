// DATA DEMO, disalin dari server/seeders/Data.js. Semua password diganti 'demo1234'
// karena file ini ikut terkirim ke browser.
// ============================================================
// db_kiru — Seed Data (Revisi)
// Catatan: purchase_price adalah data dummy/estimasi (inferensi),
// karena sumber Data.js sebelumnya belum menyediakan harga modal.
// Struktur field mengikuti kolom purchase_price pada product_units.
// ============================================================

//  BRANCHES  (3)
export const branchesData = [
    {
        "name": "Branch A",
        "location": "Jakarta",
        "is_active": true
    },
    {
        "name": "Branch B",
        "location": "Bandung",
        "is_active": true
    },
    {
        "name": "Branch C",
        "location": "Tangerang",
        "is_active": true
    }
];

//  ROLES  (3)
export const rolesData = [
    {
        "role_name": "owner",
    
    },
    {
        "role_name": "admin",
       
    },
    {
        "role_name": "kasir",
       
    }
];

//  CATEGORIES  (5) — 1 inactive: Perlengkapan
export const categoriesData = [
    {
        "name": "Minuman",
        "is_active": true
    },
    {
        "name": "Makanan Ringan",
        "is_active": true
    },
    {
        "name": "Alat Tulis",
        "is_active": true
    },
    {
        "name": "Perlengkapan",
        "is_active": false
    },
    {
        "name": "Elektronik",
        "is_active": true
    }
];

//  USERS  (10)
export const usersData = [
    {
        "name": "Super Admin",
        "username": "owner12345",
        "email": "owner@demo.test",
        "password": "demo1234",
        "status": "active",
        "roleName": "owner",
        "branchName": "Branch A"
    },
    {
        "name": "Salsabila Putri Fathiyah",
        "username": "salsabila",
        "email": "salsabila@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "kasir",
        "branchName": "Branch A"
    },
    {
        "name": "Arhjt Kurniawan",
        "username": "arhjt",
        "email": "arhjt@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "kasir",
        "branchName": "Branch B"
    },
    {
        "name": "Budi Santoso",
        "username": "budi.santoso",
        "email": "budi@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "admin",
        "branchName": "Branch A"
    },
    {
        "name": "Dewi Rahayu",
        "username": "dewi.rahayu",
        "email": "dewi@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "kasir",
        "branchName": "Branch A"
    },
    {
        "name": "Eko Prasetyo",
        "username": "eko.prasetyo",
        "email": "eko@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "kasir",
        "branchName": "Branch B"
    },
    {
        "name": "Fitri Handayani",
        "username": "fitri.handayani",
        "email": "fitri@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "admin",
        "branchName": "Branch B"
    },
    {
        "name": "Galuh Permata",
        "username": "galuh.permata",
        "email": "galuh@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "kasir",
        "branchName": "Branch C"
    },
    {
        "name": "Hendra Wijaya",
        "username": "hendra.wijaya",
        "email": "hendra@pos.id",
        "password": "demo1234",
        "status": "inactive",
        "roleName": "kasir",
        "branchName": "Branch C"
    },
    {
        "name": "Indah Lestari",
        "username": "indah.lestari",
        "email": "indah@pos.id",
        "password": "demo1234",
        "status": "active",
        "roleName": "admin",
        "branchName": "Branch C"
    }
];

//  PRODUCTS  (50, dengan units bersarang — total 97 unit)
// 1 produk inactive: Stapler Kecil (kategori: Alat Tulis) -> unit-nya ikut is_active:false
// Base unit = harga modal realistis (rasio biaya per kategori).
// Unit grosir/paket = harga dasar unit x multiplier (purchase_price & selling_price).
export const productsData = [
    {
        "name": "Kopi Susu Gula Aren",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 6800,
                "selling_price": 15000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 81600,
                "selling_price": 180000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Teh Manis Dingin",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 2300,
                "selling_price": 5000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 27600,
                "selling_price": 60000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Susu UHT Cokelat",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 3200,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Karton",
                "multiplier": 24,
                "is_base_unit": false,
                "purchase_price": 76800,
                "selling_price": 168000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Air Mineral 600ml",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Botol",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 1600,
                "selling_price": 3500,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 24,
                "is_base_unit": false,
                "purchase_price": 38400,
                "selling_price": 84000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Jus Jeruk Segar",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5400,
                "selling_price": 12000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 64800,
                "selling_price": 144000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Es Kopi Americano",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 8100,
                "selling_price": 18000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 97200,
                "selling_price": 216000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Minuman Soda Lemon",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Botol",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4500,
                "selling_price": 10000,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 54000,
                "selling_price": 120000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Matcha Latte",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 9900,
                "selling_price": 22000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 118800,
                "selling_price": 264000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Coklat Panas",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Cup",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5900,
                "selling_price": 13000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 70800,
                "selling_price": 156000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Infused Water Rasa Buah",
        "cat": "Minuman",
        "is_active": true,
        "units": [
            {
                "unit_name": "Botol",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 3600,
                "selling_price": 8000,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 43200,
                "selling_price": 96000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Keripik Singkong Pedas",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 7200,
                "selling_price": 10000,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 20,
                "is_base_unit": false,
                "purchase_price": 144000,
                "selling_price": 200000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Biskuit Cokelat",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 6100,
                "selling_price": 8500,
                "is_active": true
            },
            {
                "unit_name": "Karton",
                "multiplier": 48,
                "is_base_unit": false,
                "purchase_price": 292800,
                "selling_price": 408000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Kacang Atom",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4300,
                "selling_price": 6000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 51600,
                "selling_price": 72000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Roti Bakar Keju",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 11000,
                "selling_price": 15000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 132000,
                "selling_price": 180000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Permen Mint Box",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Box",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 3600,
                "selling_price": 5000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 43200,
                "selling_price": 60000,
                "is_active": true
            },
            {
                "unit_name": "Gross",
                "multiplier": 144,
                "is_base_unit": false,
                "purchase_price": 518400,
                "selling_price": 720000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Wafer Stik Vanilla",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5000,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Karton",
                "multiplier": 24,
                "is_base_unit": false,
                "purchase_price": 120000,
                "selling_price": 168000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Chiki Spiral Keju",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4000,
                "selling_price": 5500,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 40,
                "is_base_unit": false,
                "purchase_price": 160000,
                "selling_price": 220000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Mie Goreng Instan",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 2500,
                "selling_price": 3500,
                "is_active": true
            },
            {
                "unit_name": "Dus",
                "multiplier": 40,
                "is_base_unit": false,
                "purchase_price": 100000,
                "selling_price": 140000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Coklat Batang Susu",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 8600,
                "selling_price": 12000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 103200,
                "selling_price": 144000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Popcorn Karamel",
        "cat": "Makanan Ringan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 6500,
                "selling_price": 9000,
                "is_active": true
            },
            {
                "unit_name": "Karton",
                "multiplier": 24,
                "is_base_unit": false,
                "purchase_price": 156000,
                "selling_price": 216000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Pulpen Gel Hitam",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 2900,
                "selling_price": 4500,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 34800,
                "selling_price": 54000,
                "is_active": true
            },
            {
                "unit_name": "Gross",
                "multiplier": 144,
                "is_base_unit": false,
                "purchase_price": 417600,
                "selling_price": 648000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Buku Tulis A5",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4600,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Pak",
                "multiplier": 10,
                "is_base_unit": false,
                "purchase_price": 46000,
                "selling_price": 70000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Pensil 2B",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 1600,
                "selling_price": 2500,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 19200,
                "selling_price": 30000,
                "is_active": true
            },
            {
                "unit_name": "Gross",
                "multiplier": 144,
                "is_base_unit": false,
                "purchase_price": 230400,
                "selling_price": 360000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Penghapus Putih",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 1300,
                "selling_price": 2000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 15600,
                "selling_price": 24000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Penggaris 30cm",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 3300,
                "selling_price": 5000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 39600,
                "selling_price": 60000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Spidol Boardmarker Hitam",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5200,
                "selling_price": 8000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 62400,
                "selling_price": 96000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Correction Pen",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4600,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 55200,
                "selling_price": 84000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Stapler Kecil",
        "cat": "Alat Tulis",
        "is_active": false,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 13000,
                "selling_price": 20000,
                "is_active": false
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 156000,
                "selling_price": 240000,
                "is_active": false
            }
        ]
    },
    {
        "name": "Isi Stapler No.10",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Box",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 2300,
                "selling_price": 3500,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 27600,
                "selling_price": 42000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Klip Kertas Besar",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Box",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5200,
                "selling_price": 8000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 62400,
                "selling_price": 96000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Buku Tulis 58 Lembar",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4600,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Pak",
                "multiplier": 10,
                "is_base_unit": false,
                "purchase_price": 46000,
                "selling_price": 70000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Stabilo Boss Kuning",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5900,
                "selling_price": 9000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 70800,
                "selling_price": 108000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Map Plastik Bening",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 2600,
                "selling_price": 4000,
                "is_active": true
            },
            {
                "unit_name": "Pak",
                "multiplier": 10,
                "is_base_unit": false,
                "purchase_price": 26000,
                "selling_price": 40000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Kertas A4 70gr (1 Rim)",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Rim",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 32500,
                "selling_price": 50000,
                "is_active": true
            },
            {
                "unit_name": "Karton",
                "multiplier": 5,
                "is_base_unit": false,
                "purchase_price": 162500,
                "selling_price": 250000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Amplop Putih",
        "cat": "Alat Tulis",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pack",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 7800,
                "selling_price": 12000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 93600,
                "selling_price": 144000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Gunting Medium",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 8700,
                "selling_price": 14000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 104400,
                "selling_price": 168000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Cutter Besar",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 6200,
                "selling_price": 10000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 74400,
                "selling_price": 120000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Double Tape 1cm x 10m",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Roll",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 4300,
                "selling_price": 7000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 51600,
                "selling_price": 84000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Selotip Bening 2cm x 50m",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Roll",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 5900,
                "selling_price": 9500,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 70800,
                "selling_price": 114000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Penjepit Binder A4",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 15500,
                "selling_price": 25000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 186000,
                "selling_price": 300000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Ordner Tebal 7cm",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 21500,
                "selling_price": 35000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Label Stiker A4",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pack",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 11000,
                "selling_price": 18000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 132000,
                "selling_price": 216000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Post-it 3x3 (1 Pack)",
        "cat": "Perlengkapan",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pack",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 9900,
                "selling_price": 16000,
                "is_active": true
            },
            {
                "unit_name": "Lusin",
                "multiplier": 12,
                "is_base_unit": false,
                "purchase_price": 118800,
                "selling_price": 192000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Mouse Pad Polos",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 13000,
                "selling_price": 18000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Kabel USB A-to-B 1m",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 14500,
                "selling_price": 20000,
                "is_active": true
            },
            {
                "unit_name": "Pak",
                "multiplier": 10,
                "is_base_unit": false,
                "purchase_price": 145000,
                "selling_price": 200000,
                "is_active": true
            }
        ]
    },
    {
        "name": "USB Hub 4 Port",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 32500,
                "selling_price": 45000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Mouse Wireless",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 93500,
                "selling_price": 130000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Keyboard Wireless",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 133000,
                "selling_price": 185000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Lampu LED 5W",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 14500,
                "selling_price": 20000,
                "is_active": true
            },
            {
                "unit_name": "Pak",
                "multiplier": 10,
                "is_base_unit": false,
                "purchase_price": 145000,
                "selling_price": 200000,
                "is_active": true
            }
        ]
    },
    {
        "name": "Stop Kontak 3 Lubang",
        "cat": "Elektronik",
        "is_active": true,
        "units": [
            {
                "unit_name": "Pcs",
                "multiplier": 1,
                "is_base_unit": true,
                "purchase_price": 21500,
                "selling_price": 30000,
                "is_active": true
            }
        ]
    }
];

//  STOCKS  (150 = 50 produk x 3 cabang)
// Distribusi: 15 out-of-stock (0), 30 low-stock (2-5), 60 normal (10-60), 45 high (70-300).
export const stocksData = [
    {
        "branchName": "Branch A",
        "productName": "Kopi Susu Gula Aren",
        "quantity": 208
    },
    {
        "branchName": "Branch B",
        "productName": "Kopi Susu Gula Aren",
        "quantity": 138
    },
    {
        "branchName": "Branch C",
        "productName": "Kopi Susu Gula Aren",
        "quantity": 43
    },
    {
        "branchName": "Branch A",
        "productName": "Teh Manis Dingin",
        "quantity": 15
    },
    {
        "branchName": "Branch B",
        "productName": "Teh Manis Dingin",
        "quantity": 95
    },
    {
        "branchName": "Branch C",
        "productName": "Teh Manis Dingin",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Susu UHT Cokelat",
        "quantity": 5
    },
    {
        "branchName": "Branch B",
        "productName": "Susu UHT Cokelat",
        "quantity": 233
    },
    {
        "branchName": "Branch C",
        "productName": "Susu UHT Cokelat",
        "quantity": 2
    },
    {
        "branchName": "Branch A",
        "productName": "Air Mineral 600ml",
        "quantity": 59
    },
    {
        "branchName": "Branch B",
        "productName": "Air Mineral 600ml",
        "quantity": 287
    },
    {
        "branchName": "Branch C",
        "productName": "Air Mineral 600ml",
        "quantity": 163
    },
    {
        "branchName": "Branch A",
        "productName": "Jus Jeruk Segar",
        "quantity": 2
    },
    {
        "branchName": "Branch B",
        "productName": "Jus Jeruk Segar",
        "quantity": 46
    },
    {
        "branchName": "Branch C",
        "productName": "Jus Jeruk Segar",
        "quantity": 30
    },
    {
        "branchName": "Branch A",
        "productName": "Es Kopi Americano",
        "quantity": 75
    },
    {
        "branchName": "Branch B",
        "productName": "Es Kopi Americano",
        "quantity": 93
    },
    {
        "branchName": "Branch C",
        "productName": "Es Kopi Americano",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Minuman Soda Lemon",
        "quantity": 238
    },
    {
        "branchName": "Branch B",
        "productName": "Minuman Soda Lemon",
        "quantity": 3
    },
    {
        "branchName": "Branch C",
        "productName": "Minuman Soda Lemon",
        "quantity": 160
    },
    {
        "branchName": "Branch A",
        "productName": "Matcha Latte",
        "quantity": 24
    },
    {
        "branchName": "Branch B",
        "productName": "Matcha Latte",
        "quantity": 125
    },
    {
        "branchName": "Branch C",
        "productName": "Matcha Latte",
        "quantity": 36
    },
    {
        "branchName": "Branch A",
        "productName": "Coklat Panas",
        "quantity": 34
    },
    {
        "branchName": "Branch B",
        "productName": "Coklat Panas",
        "quantity": 10
    },
    {
        "branchName": "Branch C",
        "productName": "Coklat Panas",
        "quantity": 40
    },
    {
        "branchName": "Branch A",
        "productName": "Infused Water Rasa Buah",
        "quantity": 29
    },
    {
        "branchName": "Branch B",
        "productName": "Infused Water Rasa Buah",
        "quantity": 43
    },
    {
        "branchName": "Branch C",
        "productName": "Infused Water Rasa Buah",
        "quantity": 5
    },
    {
        "branchName": "Branch A",
        "productName": "Keripik Singkong Pedas",
        "quantity": 0
    },
    {
        "branchName": "Branch B",
        "productName": "Keripik Singkong Pedas",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Keripik Singkong Pedas",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Biskuit Cokelat",
        "quantity": 3
    },
    {
        "branchName": "Branch B",
        "productName": "Biskuit Cokelat",
        "quantity": 39
    },
    {
        "branchName": "Branch C",
        "productName": "Biskuit Cokelat",
        "quantity": 0
    },
    {
        "branchName": "Branch A",
        "productName": "Kacang Atom",
        "quantity": 187
    },
    {
        "branchName": "Branch B",
        "productName": "Kacang Atom",
        "quantity": 10
    },
    {
        "branchName": "Branch C",
        "productName": "Kacang Atom",
        "quantity": 210
    },
    {
        "branchName": "Branch A",
        "productName": "Roti Bakar Keju",
        "quantity": 173
    },
    {
        "branchName": "Branch B",
        "productName": "Roti Bakar Keju",
        "quantity": 11
    },
    {
        "branchName": "Branch C",
        "productName": "Roti Bakar Keju",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Permen Mint Box",
        "quantity": 26
    },
    {
        "branchName": "Branch B",
        "productName": "Permen Mint Box",
        "quantity": 3
    },
    {
        "branchName": "Branch C",
        "productName": "Permen Mint Box",
        "quantity": 52
    },
    {
        "branchName": "Branch A",
        "productName": "Wafer Stik Vanilla",
        "quantity": 26
    },
    {
        "branchName": "Branch B",
        "productName": "Wafer Stik Vanilla",
        "quantity": 53
    },
    {
        "branchName": "Branch C",
        "productName": "Wafer Stik Vanilla",
        "quantity": 15
    },
    {
        "branchName": "Branch A",
        "productName": "Chiki Spiral Keju",
        "quantity": 168
    },
    {
        "branchName": "Branch B",
        "productName": "Chiki Spiral Keju",
        "quantity": 44
    },
    {
        "branchName": "Branch C",
        "productName": "Chiki Spiral Keju",
        "quantity": 20
    },
    {
        "branchName": "Branch A",
        "productName": "Mie Goreng Instan",
        "quantity": 0
    },
    {
        "branchName": "Branch B",
        "productName": "Mie Goreng Instan",
        "quantity": 2
    },
    {
        "branchName": "Branch C",
        "productName": "Mie Goreng Instan",
        "quantity": 171
    },
    {
        "branchName": "Branch A",
        "productName": "Coklat Batang Susu",
        "quantity": 59
    },
    {
        "branchName": "Branch B",
        "productName": "Coklat Batang Susu",
        "quantity": 218
    },
    {
        "branchName": "Branch C",
        "productName": "Coklat Batang Susu",
        "quantity": 212
    },
    {
        "branchName": "Branch A",
        "productName": "Popcorn Karamel",
        "quantity": 16
    },
    {
        "branchName": "Branch B",
        "productName": "Popcorn Karamel",
        "quantity": 161
    },
    {
        "branchName": "Branch C",
        "productName": "Popcorn Karamel",
        "quantity": 113
    },
    {
        "branchName": "Branch A",
        "productName": "Pulpen Gel Hitam",
        "quantity": 221
    },
    {
        "branchName": "Branch B",
        "productName": "Pulpen Gel Hitam",
        "quantity": 59
    },
    {
        "branchName": "Branch C",
        "productName": "Pulpen Gel Hitam",
        "quantity": 0
    },
    {
        "branchName": "Branch A",
        "productName": "Buku Tulis A5",
        "quantity": 45
    },
    {
        "branchName": "Branch B",
        "productName": "Buku Tulis A5",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Buku Tulis A5",
        "quantity": 0
    },
    {
        "branchName": "Branch A",
        "productName": "Pensil 2B",
        "quantity": 292
    },
    {
        "branchName": "Branch B",
        "productName": "Pensil 2B",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Pensil 2B",
        "quantity": 5
    },
    {
        "branchName": "Branch A",
        "productName": "Penghapus Putih",
        "quantity": 5
    },
    {
        "branchName": "Branch B",
        "productName": "Penghapus Putih",
        "quantity": 4
    },
    {
        "branchName": "Branch C",
        "productName": "Penghapus Putih",
        "quantity": 57
    },
    {
        "branchName": "Branch A",
        "productName": "Penggaris 30cm",
        "quantity": 265
    },
    {
        "branchName": "Branch B",
        "productName": "Penggaris 30cm",
        "quantity": 59
    },
    {
        "branchName": "Branch C",
        "productName": "Penggaris 30cm",
        "quantity": 149
    },
    {
        "branchName": "Branch A",
        "productName": "Spidol Boardmarker Hitam",
        "quantity": 35
    },
    {
        "branchName": "Branch B",
        "productName": "Spidol Boardmarker Hitam",
        "quantity": 4
    },
    {
        "branchName": "Branch C",
        "productName": "Spidol Boardmarker Hitam",
        "quantity": 21
    },
    {
        "branchName": "Branch A",
        "productName": "Correction Pen",
        "quantity": 2
    },
    {
        "branchName": "Branch B",
        "productName": "Correction Pen",
        "quantity": 11
    },
    {
        "branchName": "Branch C",
        "productName": "Correction Pen",
        "quantity": 221
    },
    {
        "branchName": "Branch A",
        "productName": "Stapler Kecil",
        "quantity": 291
    },
    {
        "branchName": "Branch B",
        "productName": "Stapler Kecil",
        "quantity": 288
    },
    {
        "branchName": "Branch C",
        "productName": "Stapler Kecil",
        "quantity": 23
    },
    {
        "branchName": "Branch A",
        "productName": "Isi Stapler No.10",
        "quantity": 182
    },
    {
        "branchName": "Branch B",
        "productName": "Isi Stapler No.10",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Isi Stapler No.10",
        "quantity": 58
    },
    {
        "branchName": "Branch A",
        "productName": "Klip Kertas Besar",
        "quantity": 51
    },
    {
        "branchName": "Branch B",
        "productName": "Klip Kertas Besar",
        "quantity": 198
    },
    {
        "branchName": "Branch C",
        "productName": "Klip Kertas Besar",
        "quantity": 15
    },
    {
        "branchName": "Branch A",
        "productName": "Buku Tulis 58 Lembar",
        "quantity": 124
    },
    {
        "branchName": "Branch B",
        "productName": "Buku Tulis 58 Lembar",
        "quantity": 285
    },
    {
        "branchName": "Branch C",
        "productName": "Buku Tulis 58 Lembar",
        "quantity": 32
    },
    {
        "branchName": "Branch A",
        "productName": "Stabilo Boss Kuning",
        "quantity": 4
    },
    {
        "branchName": "Branch B",
        "productName": "Stabilo Boss Kuning",
        "quantity": 200
    },
    {
        "branchName": "Branch C",
        "productName": "Stabilo Boss Kuning",
        "quantity": 28
    },
    {
        "branchName": "Branch A",
        "productName": "Map Plastik Bening",
        "quantity": 31
    },
    {
        "branchName": "Branch B",
        "productName": "Map Plastik Bening",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Map Plastik Bening",
        "quantity": 41
    },
    {
        "branchName": "Branch A",
        "productName": "Kertas A4 70gr (1 Rim)",
        "quantity": 2
    },
    {
        "branchName": "Branch B",
        "productName": "Kertas A4 70gr (1 Rim)",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Kertas A4 70gr (1 Rim)",
        "quantity": 15
    },
    {
        "branchName": "Branch A",
        "productName": "Amplop Putih",
        "quantity": 265
    },
    {
        "branchName": "Branch B",
        "productName": "Amplop Putih",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Amplop Putih",
        "quantity": 28
    },
    {
        "branchName": "Branch A",
        "productName": "Gunting Medium",
        "quantity": 240
    },
    {
        "branchName": "Branch B",
        "productName": "Gunting Medium",
        "quantity": 55
    },
    {
        "branchName": "Branch C",
        "productName": "Gunting Medium",
        "quantity": 118
    },
    {
        "branchName": "Branch A",
        "productName": "Cutter Besar",
        "quantity": 13
    },
    {
        "branchName": "Branch B",
        "productName": "Cutter Besar",
        "quantity": 5
    },
    {
        "branchName": "Branch C",
        "productName": "Cutter Besar",
        "quantity": 186
    },
    {
        "branchName": "Branch A",
        "productName": "Double Tape 1cm x 10m",
        "quantity": 0
    },
    {
        "branchName": "Branch B",
        "productName": "Double Tape 1cm x 10m",
        "quantity": 26
    },
    {
        "branchName": "Branch C",
        "productName": "Double Tape 1cm x 10m",
        "quantity": 0
    },
    {
        "branchName": "Branch A",
        "productName": "Selotip Bening 2cm x 50m",
        "quantity": 51
    },
    {
        "branchName": "Branch B",
        "productName": "Selotip Bening 2cm x 50m",
        "quantity": 2
    },
    {
        "branchName": "Branch C",
        "productName": "Selotip Bening 2cm x 50m",
        "quantity": 55
    },
    {
        "branchName": "Branch A",
        "productName": "Penjepit Binder A4",
        "quantity": 111
    },
    {
        "branchName": "Branch B",
        "productName": "Penjepit Binder A4",
        "quantity": 5
    },
    {
        "branchName": "Branch C",
        "productName": "Penjepit Binder A4",
        "quantity": 142
    },
    {
        "branchName": "Branch A",
        "productName": "Ordner Tebal 7cm",
        "quantity": 299
    },
    {
        "branchName": "Branch B",
        "productName": "Ordner Tebal 7cm",
        "quantity": 5
    },
    {
        "branchName": "Branch C",
        "productName": "Ordner Tebal 7cm",
        "quantity": 29
    },
    {
        "branchName": "Branch A",
        "productName": "Label Stiker A4",
        "quantity": 32
    },
    {
        "branchName": "Branch B",
        "productName": "Label Stiker A4",
        "quantity": 0
    },
    {
        "branchName": "Branch C",
        "productName": "Label Stiker A4",
        "quantity": 23
    },
    {
        "branchName": "Branch A",
        "productName": "Post-it 3x3 (1 Pack)",
        "quantity": 31
    },
    {
        "branchName": "Branch B",
        "productName": "Post-it 3x3 (1 Pack)",
        "quantity": 2
    },
    {
        "branchName": "Branch C",
        "productName": "Post-it 3x3 (1 Pack)",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Mouse Pad Polos",
        "quantity": 173
    },
    {
        "branchName": "Branch B",
        "productName": "Mouse Pad Polos",
        "quantity": 21
    },
    {
        "branchName": "Branch C",
        "productName": "Mouse Pad Polos",
        "quantity": 4
    },
    {
        "branchName": "Branch A",
        "productName": "Kabel USB A-to-B 1m",
        "quantity": 237
    },
    {
        "branchName": "Branch B",
        "productName": "Kabel USB A-to-B 1m",
        "quantity": 3
    },
    {
        "branchName": "Branch C",
        "productName": "Kabel USB A-to-B 1m",
        "quantity": 127
    },
    {
        "branchName": "Branch A",
        "productName": "USB Hub 4 Port",
        "quantity": 57
    },
    {
        "branchName": "Branch B",
        "productName": "USB Hub 4 Port",
        "quantity": 52
    },
    {
        "branchName": "Branch C",
        "productName": "USB Hub 4 Port",
        "quantity": 3
    },
    {
        "branchName": "Branch A",
        "productName": "Mouse Wireless",
        "quantity": 39
    },
    {
        "branchName": "Branch B",
        "productName": "Mouse Wireless",
        "quantity": 232
    },
    {
        "branchName": "Branch C",
        "productName": "Mouse Wireless",
        "quantity": 2
    },
    {
        "branchName": "Branch A",
        "productName": "Keyboard Wireless",
        "quantity": 58
    },
    {
        "branchName": "Branch B",
        "productName": "Keyboard Wireless",
        "quantity": 17
    },
    {
        "branchName": "Branch C",
        "productName": "Keyboard Wireless",
        "quantity": 55
    },
    {
        "branchName": "Branch A",
        "productName": "Lampu LED 5W",
        "quantity": 289
    },
    {
        "branchName": "Branch B",
        "productName": "Lampu LED 5W",
        "quantity": 180
    },
    {
        "branchName": "Branch C",
        "productName": "Lampu LED 5W",
        "quantity": 5
    },
    {
        "branchName": "Branch A",
        "productName": "Stop Kontak 3 Lubang",
        "quantity": 30
    },
    {
        "branchName": "Branch B",
        "productName": "Stop Kontak 3 Lubang",
        "quantity": 44
    },
    {
        "branchName": "Branch C",
        "productName": "Stop Kontak 3 Lubang",
        "quantity": 32
    }
];

//  TRANSACTIONS  (50) — 4 void (dengan cancelled_at & cancel_reason), 46 completed.
// items[].unit_price   = snapshot selling_price unit saat transaksi
// items[].purchase_price = snapshot purchase_price unit saat transaksi (modal)
// Total transaction items: 116
export const transactionsData = [
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-05-08T03:31:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mouse Wireless",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 130000,
                "purchase_price": 93500
            },
            {
                "productName": "Keyboard Wireless",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 185000,
                "purchase_price": 133000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-05-07T00:25:00Z",
        "status": "void",
        "items": [
            {
                "productName": "Pensil 2B",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 2500,
                "purchase_price": 1600
            },
            {
                "productName": "Penghapus Putih",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 2000,
                "purchase_price": 1300
            },
            {
                "productName": "Isi Stapler No.10",
                "unitName": "Box",
                "quantity": 1,
                "unit_price": 3500,
                "purchase_price": 2300
            }
        ],
        "cancelled_at": "2026-05-07T00:32:00Z",
        "cancel_reason": "Kesalahan input barang oleh kasir"
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-05-07T00:18:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Buku Tulis 58 Lembar",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 7000,
                "purchase_price": 4600
            },
            {
                "productName": "Correction Pen",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 7000,
                "purchase_price": 4600
            },
            {
                "productName": "Spidol Boardmarker Hitam",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 8000,
                "purchase_price": 5200
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-05-07T00:06:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Penggaris 30cm",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 5000,
                "purchase_price": 3300
            },
            {
                "productName": "Pensil 2B",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 2500,
                "purchase_price": 1600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-05-07T00:05:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Pulpen Gel Hitam",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 4500,
                "purchase_price": 2900
            },
            {
                "productName": "Penghapus Putih",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 2000,
                "purchase_price": 1300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-05-06T08:15:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kertas A4 70gr (1 Rim)",
                "unitName": "Rim",
                "quantity": 2,
                "unit_price": 50000,
                "purchase_price": 32500
            },
            {
                "productName": "Amplop Putih",
                "unitName": "Pack",
                "quantity": 3,
                "unit_price": 12000,
                "purchase_price": 7800
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-05-06T09:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Keripik Singkong Pedas",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 10000,
                "purchase_price": 7200
            },
            {
                "productName": "Biskuit Cokelat",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 8500,
                "purchase_price": 6100
            },
            {
                "productName": "Permen Mint Box",
                "unitName": "Box",
                "quantity": 4,
                "unit_price": 5000,
                "purchase_price": 3600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-05-05T11:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kopi Susu Gula Aren",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 15000,
                "purchase_price": 6800
            },
            {
                "productName": "Teh Manis Dingin",
                "unitName": "Cup",
                "quantity": 4,
                "unit_price": 5000,
                "purchase_price": 2300
            },
            {
                "productName": "Air Mineral 600ml",
                "unitName": "Botol",
                "quantity": 6,
                "unit_price": 3500,
                "purchase_price": 1600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-05-05T13:45:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Map Plastik Bening",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 4000,
                "purchase_price": 2600
            },
            {
                "productName": "Post-it 3x3 (1 Pack)",
                "unitName": "Pack",
                "quantity": 2,
                "unit_price": 16000,
                "purchase_price": 9900
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-05-04T10:20:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mouse Pad Polos",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 18000,
                "purchase_price": 13000
            },
            {
                "productName": "Kabel USB A-to-B 1m",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 20000,
                "purchase_price": 14500
            },
            {
                "productName": "USB Hub 4 Port",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 45000,
                "purchase_price": 32500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-04-30T14:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Air Mineral 600ml",
                "unitName": "Botol",
                "quantity": 6,
                "unit_price": 3500,
                "purchase_price": 1600
            },
            {
                "productName": "Teh Manis Dingin",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 5000,
                "purchase_price": 2300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-04-29T09:10:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Buku Tulis 58 Lembar",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 7000,
                "purchase_price": 4600
            },
            {
                "productName": "Stapler Kecil",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 20000,
                "purchase_price": 13000
            },
            {
                "productName": "Isi Stapler No.10",
                "unitName": "Box",
                "quantity": 2,
                "unit_price": 3500,
                "purchase_price": 2300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-04-28T15:30:00Z",
        "status": "void",
        "items": [
            {
                "productName": "Mie Goreng Instan",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 3500,
                "purchase_price": 2500
            },
            {
                "productName": "Keripik Singkong Pedas",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 10000,
                "purchase_price": 7200
            },
            {
                "productName": "Popcorn Karamel",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 9000,
                "purchase_price": 6500
            }
        ],
        "cancelled_at": "2026-04-28T15:37:00Z",
        "cancel_reason": "Pembayaran dibatalkan oleh pelanggan"
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-04-27T11:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Lampu LED 5W",
                "unitName": "Pcs",
                "quantity": 4,
                "unit_price": 20000,
                "purchase_price": 14500
            },
            {
                "productName": "Stop Kontak 3 Lubang",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 30000,
                "purchase_price": 21500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-04-26T16:45:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Spidol Boardmarker Hitam",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 8000,
                "purchase_price": 5200
            },
            {
                "productName": "Stabilo Boss Kuning",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 9000,
                "purchase_price": 5900
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-04-25T08:50:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Matcha Latte",
                "unitName": "Cup",
                "quantity": 4,
                "unit_price": 22000,
                "purchase_price": 9900
            },
            {
                "productName": "Es Kopi Americano",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 18000,
                "purchase_price": 8100
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-04-24T10:15:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kertas A4 70gr (1 Rim)",
                "unitName": "Rim",
                "quantity": 3,
                "unit_price": 50000,
                "purchase_price": 32500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-04-23T14:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Penjepit Binder A4",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 25000,
                "purchase_price": 15500
            },
            {
                "productName": "Ordner Tebal 7cm",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 35000,
                "purchase_price": 21500
            },
            {
                "productName": "Label Stiker A4",
                "unitName": "Pack",
                "quantity": 2,
                "unit_price": 18000,
                "purchase_price": 11000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-04-22T09:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Amplop Putih",
                "unitName": "Pack",
                "quantity": 5,
                "unit_price": 12000,
                "purchase_price": 7800
            },
            {
                "productName": "Map Plastik Bening",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 4000,
                "purchase_price": 2600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-04-21T11:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Wafer Stik Vanilla",
                "unitName": "Pcs",
                "quantity": 6,
                "unit_price": 7000,
                "purchase_price": 5000
            },
            {
                "productName": "Coklat Batang Susu",
                "unitName": "Pcs",
                "quantity": 4,
                "unit_price": 12000,
                "purchase_price": 8600
            },
            {
                "productName": "Kacang Atom",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 6000,
                "purchase_price": 4300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-03-31T15:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kertas A4 70gr (1 Rim)",
                "unitName": "Rim",
                "quantity": 5,
                "unit_price": 50000,
                "purchase_price": 32500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-03-28T10:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Gunting Medium",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 14000,
                "purchase_price": 8700
            },
            {
                "productName": "Cutter Besar",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 10000,
                "purchase_price": 6200
            },
            {
                "productName": "Double Tape 1cm x 10m",
                "unitName": "Roll",
                "quantity": 5,
                "unit_price": 7000,
                "purchase_price": 4300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-03-25T13:45:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Lampu LED 5W",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 20000,
                "purchase_price": 14500
            },
            {
                "productName": "Kabel USB A-to-B 1m",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 20000,
                "purchase_price": 14500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-03-22T09:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Pensil 2B",
                "unitName": "Lusin",
                "quantity": 2,
                "unit_price": 30000,
                "purchase_price": 19200
            },
            {
                "productName": "Pulpen Gel Hitam",
                "unitName": "Lusin",
                "quantity": 1,
                "unit_price": 54000,
                "purchase_price": 34800
            },
            {
                "productName": "Penggaris 30cm",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 5000,
                "purchase_price": 3300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-03-20T16:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Chiki Spiral Keju",
                "unitName": "Pcs",
                "quantity": 8,
                "unit_price": 5500,
                "purchase_price": 4000
            },
            {
                "productName": "Biskuit Cokelat",
                "unitName": "Pcs",
                "quantity": 6,
                "unit_price": 8500,
                "purchase_price": 6100
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-03-18T11:15:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Klip Kertas Besar",
                "unitName": "Box",
                "quantity": 4,
                "unit_price": 8000,
                "purchase_price": 5200
            },
            {
                "productName": "Selotip Bening 2cm x 50m",
                "unitName": "Roll",
                "quantity": 4,
                "unit_price": 9500,
                "purchase_price": 5900
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-03-15T14:20:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mouse Wireless",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 130000,
                "purchase_price": 93500
            },
            {
                "productName": "Mouse Pad Polos",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 18000,
                "purchase_price": 13000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-03-12T08:45:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Matcha Latte",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 22000,
                "purchase_price": 9900
            },
            {
                "productName": "Coklat Panas",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 13000,
                "purchase_price": 5900
            },
            {
                "productName": "Jus Jeruk Segar",
                "unitName": "Cup",
                "quantity": 2,
                "unit_price": 12000,
                "purchase_price": 5400
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-03-10T10:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kertas A4 70gr (1 Rim)",
                "unitName": "Rim",
                "quantity": 3,
                "unit_price": 50000,
                "purchase_price": 32500
            },
            {
                "productName": "Amplop Putih",
                "unitName": "Pack",
                "quantity": 2,
                "unit_price": 12000,
                "purchase_price": 7800
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-03-05T15:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Air Mineral 600ml",
                "unitName": "Botol",
                "quantity": 12,
                "unit_price": 3500,
                "purchase_price": 1600
            },
            {
                "productName": "Kopi Susu Gula Aren",
                "unitName": "Cup",
                "quantity": 4,
                "unit_price": 15000,
                "purchase_price": 6800
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-02-28T09:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Keyboard Wireless",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 185000,
                "purchase_price": 133000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-02-25T11:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Stop Kontak 3 Lubang",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 30000,
                "purchase_price": 21500
            },
            {
                "productName": "Lampu LED 5W",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 20000,
                "purchase_price": 14500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-02-22T14:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Stapler Kecil",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 20000,
                "purchase_price": 13000
            },
            {
                "productName": "Isi Stapler No.10",
                "unitName": "Box",
                "quantity": 10,
                "unit_price": 3500,
                "purchase_price": 2300
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-02-20T10:15:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Keripik Singkong Pedas",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 10000,
                "purchase_price": 7200
            },
            {
                "productName": "Chiki Spiral Keju",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 5500,
                "purchase_price": 4000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-02-18T16:45:00Z",
        "status": "void",
        "items": [
            {
                "productName": "Correction Pen",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 7000,
                "purchase_price": 4600
            },
            {
                "productName": "Spidol Boardmarker Hitam",
                "unitName": "Pcs",
                "quantity": 4,
                "unit_price": 8000,
                "purchase_price": 5200
            },
            {
                "productName": "Stabilo Boss Kuning",
                "unitName": "Pcs",
                "quantity": 4,
                "unit_price": 9000,
                "purchase_price": 5900
            }
        ],
        "cancelled_at": "2026-02-18T16:52:00Z",
        "cancel_reason": "Barang dikembalikan sebelum transaksi selesai"
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-02-15T09:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Penjepit Binder A4",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 25000,
                "purchase_price": 15500
            },
            {
                "productName": "Ordner Tebal 7cm",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 35000,
                "purchase_price": 21500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-02-12T13:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mouse Pad Polos",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 18000,
                "purchase_price": 13000
            },
            {
                "productName": "USB Hub 4 Port",
                "unitName": "Pcs",
                "quantity": 1,
                "unit_price": 45000,
                "purchase_price": 32500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-02-10T08:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Es Kopi Americano",
                "unitName": "Cup",
                "quantity": 5,
                "unit_price": 18000,
                "purchase_price": 8100
            },
            {
                "productName": "Matcha Latte",
                "unitName": "Cup",
                "quantity": 4,
                "unit_price": 22000,
                "purchase_price": 9900
            },
            {
                "productName": "Susu UHT Cokelat",
                "unitName": "Pcs",
                "quantity": 6,
                "unit_price": 7000,
                "purchase_price": 3200
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-01-31T15:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kertas A4 70gr (1 Rim)",
                "unitName": "Rim",
                "quantity": 10,
                "unit_price": 50000,
                "purchase_price": 32500
            },
            {
                "productName": "Amplop Putih",
                "unitName": "Lusin",
                "quantity": 1,
                "unit_price": 144000,
                "purchase_price": 93600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2026-01-28T11:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mouse Wireless",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 130000,
                "purchase_price": 93500
            },
            {
                "productName": "Kabel USB A-to-B 1m",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 20000,
                "purchase_price": 14500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-01-25T14:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Kopi Susu Gula Aren",
                "unitName": "Cup",
                "quantity": 5,
                "unit_price": 15000,
                "purchase_price": 6800
            },
            {
                "productName": "Jus Jeruk Segar",
                "unitName": "Cup",
                "quantity": 5,
                "unit_price": 12000,
                "purchase_price": 5400
            },
            {
                "productName": "Matcha Latte",
                "unitName": "Cup",
                "quantity": 3,
                "unit_price": 22000,
                "purchase_price": 9900
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2026-01-22T10:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Teh Manis Dingin",
                "unitName": "Cup",
                "quantity": 12,
                "unit_price": 5000,
                "purchase_price": 2300
            },
            {
                "productName": "Air Mineral 600ml",
                "unitName": "Botol",
                "quantity": 12,
                "unit_price": 3500,
                "purchase_price": 1600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2026-01-20T09:15:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Wafer Stik Vanilla",
                "unitName": "Pcs",
                "quantity": 8,
                "unit_price": 7000,
                "purchase_price": 5000
            },
            {
                "productName": "Popcorn Karamel",
                "unitName": "Pcs",
                "quantity": 6,
                "unit_price": 9000,
                "purchase_price": 6500
            },
            {
                "productName": "Coklat Batang Susu",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 12000,
                "purchase_price": 8600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2026-01-18T16:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Map Plastik Bening",
                "unitName": "Pcs",
                "quantity": 20,
                "unit_price": 4000,
                "purchase_price": 2600
            },
            {
                "productName": "Amplop Putih",
                "unitName": "Pack",
                "quantity": 10,
                "unit_price": 12000,
                "purchase_price": 7800
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2026-01-15T11:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Lampu LED 5W",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 20000,
                "purchase_price": 14500
            },
            {
                "productName": "Stop Kontak 3 Lubang",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 30000,
                "purchase_price": 21500
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "salsabila",
        "transaction_date": "2025-12-31T17:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Buku Tulis 58 Lembar",
                "unitName": "Pak",
                "quantity": 3,
                "unit_price": 70000,
                "purchase_price": 46000
            },
            {
                "productName": "Stapler Kecil",
                "unitName": "Pcs",
                "quantity": 5,
                "unit_price": 20000,
                "purchase_price": 13000
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "arhjt",
        "transaction_date": "2025-12-28T10:00:00Z",
        "status": "void",
        "items": [
            {
                "productName": "Keyboard Wireless",
                "unitName": "Pcs",
                "quantity": 3,
                "unit_price": 185000,
                "purchase_price": 133000
            },
            {
                "productName": "Mouse Wireless",
                "unitName": "Pcs",
                "quantity": 2,
                "unit_price": 130000,
                "purchase_price": 93500
            }
        ],
        "cancelled_at": "2025-12-28T10:07:00Z",
        "cancel_reason": "Kesalahan sistem kasir"
    },
    {
        "branchName": "Branch C",
        "userName": "galuh.permata",
        "transaction_date": "2025-12-20T14:30:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Selotip Bening 2cm x 50m",
                "unitName": "Roll",
                "quantity": 10,
                "unit_price": 9500,
                "purchase_price": 5900
            },
            {
                "productName": "Double Tape 1cm x 10m",
                "unitName": "Roll",
                "quantity": 10,
                "unit_price": 7000,
                "purchase_price": 4300
            },
            {
                "productName": "Klip Kertas Besar",
                "unitName": "Box",
                "quantity": 5,
                "unit_price": 8000,
                "purchase_price": 5200
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch A",
        "userName": "dewi.rahayu",
        "transaction_date": "2025-12-15T09:00:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Pulpen Gel Hitam",
                "unitName": "Lusin",
                "quantity": 2,
                "unit_price": 54000,
                "purchase_price": 34800
            },
            {
                "productName": "Pensil 2B",
                "unitName": "Lusin",
                "quantity": 2,
                "unit_price": 30000,
                "purchase_price": 19200
            },
            {
                "productName": "Penghapus Putih",
                "unitName": "Lusin",
                "quantity": 1,
                "unit_price": 24000,
                "purchase_price": 15600
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    },
    {
        "branchName": "Branch B",
        "userName": "eko.prasetyo",
        "transaction_date": "2025-12-10T15:45:00Z",
        "status": "completed",
        "items": [
            {
                "productName": "Mie Goreng Instan",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 3500,
                "purchase_price": 2500
            },
            {
                "productName": "Keripik Singkong Pedas",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 10000,
                "purchase_price": 7200
            },
            {
                "productName": "Biskuit Cokelat",
                "unitName": "Pcs",
                "quantity": 10,
                "unit_price": 8500,
                "purchase_price": 6100
            }
        ],
        "cancelled_at": null,
        "cancel_reason": null
    }
];
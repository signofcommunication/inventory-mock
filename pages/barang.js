// pages/barang.js - Data Barang page
export function render(storage) {
    const barang = storage.getBarang();
    return `
        <div>
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-3xl font-bold text-white">Data Barang</h1>
                    <p class="text-gray-400 mt-2">Kelola semua barang inventaris Anda</p>
                </div>
                <button id="add-barang-btn" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center">
                    <i class="fas fa-plus mr-2"></i>
                    Tambah Barang
                </button>
            </div>

            <div class="card p-6 rounded-xl mb-6">
                <div class="relative">
                    <i class="fas fa-search absolute left-4 top-3 text-gray-500"></i>
                    <input 
                        type="text" 
                        id="search-barang" 
                        placeholder="Cari barang berdasarkan kode, nama, atau kategori..." 
                        class="w-full pl-12 pr-4 py-2 form-input rounded-lg outline-none"
                    >
                </div>
            </div>

            <div class="card rounded-xl overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="border-b border-gray-700 bg-gray-800 bg-opacity-50">
                                <th class="p-4 text-left cursor-pointer hover:bg-gray-700" data-sort="kode">
                                    <span class="flex items-center">Kode <i class="fas fa-sort ml-2 text-xs"></i></span>
                                </th>
                                <th class="p-4 text-left cursor-pointer hover:bg-gray-700" data-sort="nama">
                                    <span class="flex items-center">Nama <i class="fas fa-sort ml-2 text-xs"></i></span>
                                </th>
                                <th class="p-4 text-left cursor-pointer hover:bg-gray-700" data-sort="kategori">
                                    <span class="flex items-center">Kategori <i class="fas fa-sort ml-2 text-xs"></i></span>
                                </th>
                                <th class="p-4 text-left cursor-pointer hover:bg-gray-700" data-sort="stok">
                                    <span class="flex items-center">Stok <i class="fas fa-sort ml-2 text-xs"></i></span>
                                </th>
                                <th class="p-4 text-left cursor-pointer hover:bg-gray-700" data-sort="lokasi">
                                    <span class="flex items-center">Lokasi <i class="fas fa-sort ml-2 text-xs"></i></span>
                                </th>
                                <th class="p-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="barang-table-body">
                            ${renderTableRows(barang)}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal Form -->
            <div id="barang-form" class="hidden fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50">
                <div class="bg-gray-900 p-8 rounded-2xl w-full max-w-md modal-animate border border-gray-800">
                    <h2 id="form-title" class="text-2xl font-bold text-white mb-6">Tambah Barang</h2>
                    <form id="barang-form-element" class="space-y-4">
                        <input type="hidden" id="barang-id">
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Kode Barang</label>
                            <input type="text" id="kode" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Contoh: BRG001" required>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Nama Barang</label>
                            <input type="text" id="nama" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Masukkan nama barang" required>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Kategori</label>
                            <input type="text" id="kategori" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Contoh: Elektronik" required>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Stok</label>
                            <input type="number" id="stok" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="0" required min="0">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Lokasi</label>
                            <input type="text" id="lokasi" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Contoh: Rak A1" required>
                        </div>

                        <div class="flex gap-3 pt-4">
                            <button type="button" id="cancel-btn" class="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition">
                                Batal
                            </button>
                            <button type="submit" class="flex-1 btn-primary text-white px-4 py-2 rounded-lg font-semibold">
                                Simpan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function renderTableRows(barang) {
    if (barang.length === 0) {
        return `
            <tr>
                <td colspan="6" class="p-8 text-center text-gray-400">
                    <i class="fas fa-inbox text-3xl mb-2 block opacity-50"></i>
                    Belum ada data barang
                </td>
            </tr>
        `;
    }

    return barang.map(item => `
        <tr class="table-row hover:bg-gray-800 border-b border-gray-700">
            <td class="p-4 font-mono text-blue-400 font-semibold">${item.kode}</td>
            <td class="p-4 text-white">${item.nama}</td>
            <td class="p-4">
                <span class="px-3 py-1 bg-blue-900 bg-opacity-50 text-blue-300 rounded-full text-sm">${item.kategori}</span>
            </td>
            <td class="p-4">
                <span class="px-3 py-1 ${getStockColor(item.stok)} rounded-full text-sm font-semibold">${item.stok}</span>
            </td>
            <td class="p-4 text-gray-300">${item.lokasi}</td>
            <td class="p-4 flex gap-2 justify-center">
                <button class="edit-btn bg-yellow-600 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm transition" data-id="${item.id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="delete-btn bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-lg text-sm transition" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function getStockColor(stok) {
    if (stok === 0) return 'bg-red-900 bg-opacity-50 text-red-300';
    if (stok < 5) return 'bg-yellow-900 bg-opacity-50 text-yellow-300';
    return 'bg-green-900 bg-opacity-50 text-green-300';
}

export function init(storage) {
    let barang = storage.getBarang();
    let sortField = null;
    let sortOrder = 'asc';

    const updateTable = () => {
        const searchTerm = document.getElementById('search-barang').value.toLowerCase();
        let filtered = barang.filter(item =>
            item.kode.toLowerCase().includes(searchTerm) ||
            item.nama.toLowerCase().includes(searchTerm) ||
            item.kategori.toLowerCase().includes(searchTerm)
        );
        if (sortField) {
            filtered.sort((a, b) => {
                if (a[sortField] < b[sortField]) return sortOrder === 'asc' ? -1 : 1;
                if (a[sortField] > b[sortField]) return sortOrder === 'asc' ? 1 : -1;
                return 0;
            });
        }
        document.getElementById('barang-table-body').innerHTML = renderTableRows(filtered);
        attachEventListeners();
    };

    const attachEventListeners = () => {
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = barang.find(b => b.id == id);
                if (item) {
                    document.getElementById('barang-id').value = item.id;
                    document.getElementById('kode').value = item.kode;
                    document.getElementById('nama').value = item.nama;
                    document.getElementById('kategori').value = item.kategori;
                    document.getElementById('stok').value = item.stok;
                    document.getElementById('lokasi').value = item.lokasi;
                    document.getElementById('form-title').textContent = 'Edit Barang';
                    document.getElementById('barang-form').classList.remove('hidden');
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
                    barang = barang.filter(b => b.id != id);
                    storage.saveBarang(barang);
                    updateTable();
                }
            });
        });
    };

    document.getElementById('add-barang-btn').addEventListener('click', () => {
        document.getElementById('barang-form-element').reset();
        document.getElementById('barang-id').value = '';
        document.getElementById('form-title').textContent = 'Tambah Barang';
        document.getElementById('barang-form').classList.remove('hidden');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        document.getElementById('barang-form').classList.add('hidden');
    });

    document.getElementById('barang-form-element').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('barang-id').value;
        const kode = document.getElementById('kode').value;
        const nama = document.getElementById('nama').value;
        const kategori = document.getElementById('kategori').value;
        const stok = parseInt(document.getElementById('stok').value);
        const lokasi = document.getElementById('lokasi').value;

        if (id) {
            // Edit
            const index = barang.findIndex(b => b.id == id);
            if (index !== -1) {
                barang[index] = { id: parseInt(id), kode, nama, kategori, stok, lokasi };
            }
        } else {
            // Add
            const newId = barang.length > 0 ? Math.max(...barang.map(b => b.id)) + 1 : 1;
            barang.push({ id: newId, kode, nama, kategori, stok, lokasi });
        }
        storage.saveBarang(barang);
        document.getElementById('barang-form').classList.add('hidden');
        updateTable();
    });

    document.getElementById('search-barang').addEventListener('input', updateTable);

    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', (e) => {
            const field = e.target.getAttribute('data-sort');
            if (sortField === field) {
                sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
            } else {
                sortField = field;
                sortOrder = 'asc';
            }
            updateTable();
        });
    });

    updateTable();
}

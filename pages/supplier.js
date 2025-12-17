// pages/supplier.js - Data Supplier page
export function render(storage) {
    const supplier = storage.getSupplier();
    return `
        <div>
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-3xl font-bold text-white">Data Supplier</h1>
                    <p class="text-gray-400 mt-2">Kelola daftar supplier dan kontak mereka</p>
                </div>
                <button id="add-supplier-btn" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center">
                    <i class="fas fa-plus mr-2"></i>
                    Tambah Supplier
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="supplier-list">
                ${renderCards(supplier)}
            </div>

            <!-- Modal Form -->
            <div id="supplier-form" class="hidden fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50">
                <div class="bg-gray-900 p-8 rounded-2xl w-full max-w-md modal-animate border border-gray-800">
                    <h2 id="form-title" class="text-2xl font-bold text-white mb-6">Tambah Supplier</h2>
                    <form id="supplier-form-element" class="space-y-4">
                        <input type="hidden" id="supplier-id">
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Nama Supplier</label>
                            <div class="relative">
                                <i class="fas fa-store absolute left-4 top-3 text-gray-500"></i>
                                <input type="text" id="nama" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" placeholder="Nama supplier" required>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Alamat</label>
                            <div class="relative">
                                <i class="fas fa-map-marker-alt absolute left-4 top-3 text-gray-500"></i>
                                <textarea id="alamat" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" placeholder="Alamat lengkap" rows="3" required></textarea>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Kontak</label>
                            <div class="relative">
                                <i class="fas fa-phone absolute left-4 top-3 text-gray-500"></i>
                                <input type="text" id="kontak" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" placeholder="Nomor telepon / email" required>
                            </div>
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

function renderCards(supplier) {
    if (supplier.length === 0) {
        return `
            <div class="col-span-full">
                <div class="card p-12 rounded-xl text-center">
                    <i class="fas fa-truck text-5xl text-gray-600 mb-4"></i>
                    <p class="text-gray-400">Belum ada data supplier</p>
                </div>
            </div>
        `;
    }

    return supplier.map(item => `
        <div class="card p-6 rounded-xl">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="text-lg font-bold text-white">${item.nama}</h3>
                    <p class="text-sm text-gray-400 mt-1">ID: <span class="font-mono text-blue-400">#${item.id}</span></p>
                </div>
                <div class="flex gap-2">
                    <button class="edit-btn bg-yellow-600 hover:bg-yellow-500 text-white p-2 rounded-lg text-sm transition" data-id="${item.id}" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-btn bg-red-600 hover:bg-red-500 text-white p-2 rounded-lg text-sm transition" data-id="${item.id}" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>

            <div class="space-y-3 border-t border-gray-700 pt-4">
                <div>
                    <p class="text-xs text-gray-500 mb-1">
                        <i class="fas fa-map-marker-alt mr-2"></i>Alamat
                    </p>
                    <p class="text-sm text-gray-300 leading-relaxed">${item.alamat}</p>
                </div>
                <div>
                    <p class="text-xs text-gray-500 mb-1">
                        <i class="fas fa-phone mr-2"></i>Kontak
                    </p>
                    <p class="text-sm text-blue-400 font-semibold">${item.kontak}</p>
                </div>
            </div>
        </div>
    `).join('');
}

export function init(storage) {
    let supplier = storage.getSupplier();

    const updateTable = () => {
        document.getElementById('supplier-list').innerHTML = renderCards(supplier);
        attachEventListeners();
    };

    const attachEventListeners = () => {
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = supplier.find(s => s.id == id);
                if (item) {
                    document.getElementById('supplier-id').value = item.id;
                    document.getElementById('nama').value = item.nama;
                    document.getElementById('alamat').value = item.alamat;
                    document.getElementById('kontak').value = item.kontak;
                    document.getElementById('form-title').textContent = 'Edit Supplier';
                    document.getElementById('supplier-form').classList.remove('hidden');
                }
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm('Apakah Anda yakin ingin menghapus supplier ini?')) {
                    supplier = supplier.filter(s => s.id != id);
                    storage.saveSupplier(supplier);
                    updateTable();
                }
            });
        });
    };

    document.getElementById('add-supplier-btn').addEventListener('click', () => {
        document.getElementById('supplier-form-element').reset();
        document.getElementById('supplier-id').value = '';
        document.getElementById('form-title').textContent = 'Tambah Supplier';
        document.getElementById('supplier-form').classList.remove('hidden');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        document.getElementById('supplier-form').classList.add('hidden');
    });

    document.getElementById('supplier-form-element').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('supplier-id').value;
        const nama = document.getElementById('nama').value;
        const alamat = document.getElementById('alamat').value;
        const kontak = document.getElementById('kontak').value;

        if (id) {
            // Edit
            const index = supplier.findIndex(s => s.id == id);
            if (index !== -1) {
                supplier[index] = { id: parseInt(id), nama, alamat, kontak };
            }
        } else {
            // Add
            const newId = supplier.length > 0 ? Math.max(...supplier.map(s => s.id)) + 1 : 1;
            supplier.push({ id: newId, nama, alamat, kontak });
        }
        storage.saveSupplier(supplier);
        document.getElementById('supplier-form').classList.add('hidden');
        updateTable();
    });

    updateTable();
}

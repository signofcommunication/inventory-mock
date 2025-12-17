// pages/barang-masuk.js - Barang Masuk page
export function render(storage) {
    const barangMasuk = storage.getBarangMasuk();
    const supplier = storage.getSupplier();
    const barang = storage.getBarang();
    return `
        <div>
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-3xl font-bold text-white">Barang Masuk</h1>
                    <p class="text-gray-400 mt-2">Catat kedatangan barang dari supplier</p>
                </div>
                <button id="add-barang-masuk-btn" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center">
                    <i class="fas fa-plus mr-2"></i>
                    Tambah Barang Masuk
                </button>
            </div>

            <div class="card rounded-xl overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="border-b border-gray-700 bg-gray-800 bg-opacity-50">
                                <th class="p-4 text-left">Supplier</th>
                                <th class="p-4 text-left">Barang</th>
                                <th class="p-4 text-center">Jumlah</th>
                                <th class="p-4 text-left">Tanggal</th>
                            </tr>
                        </thead>
                        <tbody id="barang-masuk-table-body">
                            ${renderTableRows(barangMasuk, supplier, barang)}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal Form -->
            <div id="barang-masuk-form" class="hidden fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50">
                <div class="bg-gray-900 p-8 rounded-2xl w-full max-w-md modal-animate border border-gray-800">
                    <h2 class="text-2xl font-bold text-white mb-6">Tambah Barang Masuk</h2>
                    <form id="barang-masuk-form-element" class="space-y-4">
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Supplier</label>
                            <select id="supplier-select" class="w-full px-4 py-2 form-input rounded-lg outline-none" required>
                                <option value="">Pilih Supplier</option>
                                ${supplier.map(s => `<option value="${s.id}">${s.nama}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Barang</label>
                            <select id="barang-select" class="w-full px-4 py-2 form-input rounded-lg outline-none" required>
                                <option value="">Pilih Barang</option>
                                ${barang.map(b => `<option value="${b.kode}">${b.nama}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Jumlah</label>
                            <input type="number" id="jumlah" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Jumlah unit" required min="1">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Tanggal</label>
                            <div class="relative">
                                <i class="fas fa-calendar absolute left-4 top-3 text-gray-500"></i>
                                <input type="date" id="tanggal" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" required>
                            </div>
                        </div>

                        <div class="flex gap-3 pt-4">
                            <button type="button" id="cancel-btn" class="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition">
                                Batal
                            </button>
                            <button type="submit" class="flex-1 btn-secondary text-white px-4 py-2 rounded-lg font-semibold">
                                Simpan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function renderTableRows(barangMasuk, supplier, barang) {
    if (barangMasuk.length === 0) {
        return `
            <tr>
                <td colspan="4" class="p-8 text-center text-gray-400">
                    <i class="fas fa-inbox text-3xl mb-2 block opacity-50"></i>
                    Belum ada data barang masuk
                </td>
            </tr>
        `;
    }

    return barangMasuk.map(item => {
        const supp = supplier.find(s => s.id == item.supplierId);
        const brg = barang.find(b => b.kode === item.kodeBarang);
        return `
            <tr class="table-row hover:bg-gray-800 border-b border-gray-700">
                <td class="p-4 font-semibold text-white">${supp ? supp.nama : 'Unknown'}</td>
                <td class="p-4 text-blue-400">${brg ? brg.nama : 'Unknown'}</td>
                <td class="p-4 text-center font-semibold text-green-400">${item.jumlah}</td>
                <td class="p-4 text-gray-300">${item.tanggal}</td>
            </tr>
        `;
    }).join('');
}

export function init(storage) {
    let barangMasuk = storage.getBarangMasuk();
    const supplier = storage.getSupplier();
    const barang = storage.getBarang();

    const updateTable = () => {
        document.getElementById('barang-masuk-table-body').innerHTML = renderTableRows(barangMasuk, supplier, barang);
    };

    document.getElementById('add-barang-masuk-btn').addEventListener('click', () => {
        document.getElementById('barang-masuk-form-element').reset();
        document.getElementById('barang-masuk-form').classList.remove('hidden');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        document.getElementById('barang-masuk-form').classList.add('hidden');
    });

    document.getElementById('barang-masuk-form-element').addEventListener('submit', (e) => {
        e.preventDefault();
        const supplierId = document.getElementById('supplier-select').value;
        const kodeBarang = document.getElementById('barang-select').value;
        const jumlah = parseInt(document.getElementById('jumlah').value);
        const tanggal = document.getElementById('tanggal').value;

        const newId = barangMasuk.length > 0 ? Math.max(...barangMasuk.map(b => b.id)) + 1 : 1;
        barangMasuk.push({ id: newId, supplierId: parseInt(supplierId), kodeBarang, jumlah, tanggal });
        storage.saveBarangMasuk(barangMasuk);
        storage.updateStock(kodeBarang, jumlah, 'add');
        document.getElementById('barang-masuk-form').classList.add('hidden');
        updateTable();
    });

    updateTable();
}

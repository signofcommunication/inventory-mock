// pages/peminjaman.js - Peminjaman page
export function render(storage) {
    const peminjaman = storage.getPeminjaman();
    const barang = storage.getBarang();
    return `
        <div>
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-3xl font-bold text-white">Peminjaman Barang</h1>
                    <p class="text-gray-400 mt-2">Kelola peminjaman dan pengembalian barang</p>
                </div>
                <button id="add-peminjaman-btn" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center">
                    <i class="fas fa-plus mr-2"></i>
                    Tambah Peminjaman
                </button>
            </div>

            <div class="card rounded-xl overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="border-b border-gray-700 bg-gray-800 bg-opacity-50">
                                <th class="p-4 text-left">Nama Peminjam</th>
                                <th class="p-4 text-left">Barang</th>
                                <th class="p-4 text-center">Jumlah</th>
                                <th class="p-4 text-left">Tgl Pinjam</th>
                                <th class="p-4 text-left">Tgl Kembali</th>
                                <th class="p-4 text-center">Status</th>
                                <th class="p-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="peminjaman-table-body">
                            ${renderTableRows(peminjaman, barang)}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal Form -->
            <div id="peminjaman-form" class="hidden fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50">
                <div class="bg-gray-900 p-8 rounded-2xl w-full max-w-md modal-animate border border-gray-800 max-h-screen overflow-y-auto">
                    <h2 id="form-title" class="text-2xl font-bold text-white mb-6">Tambah Peminjaman</h2>
                    <form id="peminjaman-form-element" class="space-y-4">
                        <input type="hidden" id="peminjaman-id">
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Nama Peminjam</label>
                            <div class="relative">
                                <i class="fas fa-user absolute left-4 top-3 text-gray-500"></i>
                                <input type="text" id="nama-peminjam" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" placeholder="Nama lengkap" required>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Pilih Barang</label>
                            <select id="barang-select" class="w-full px-4 py-2 form-input rounded-lg outline-none" required>
                                <option value="">Pilih Barang</option>
                                ${barang.map(b => `<option value="${b.kode}">${b.nama} (Stok: ${b.stok})</option>`).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Jumlah</label>
                            <input type="number" id="jumlah" class="w-full px-4 py-2 form-input rounded-lg outline-none" placeholder="Jumlah unit" required min="1">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Tanggal Pinjam</label>
                            <div class="relative">
                                <i class="fas fa-calendar absolute left-4 top-3 text-gray-500"></i>
                                <input type="date" id="tanggal-pinjam" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" required>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-semibold text-gray-300 mb-2">Tanggal Kembali</label>
                            <div class="relative">
                                <i class="fas fa-calendar absolute left-4 top-3 text-gray-500"></i>
                                <input type="date" id="tanggal-kembali" class="w-full pl-10 pr-4 py-2 form-input rounded-lg outline-none" required>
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

function renderTableRows(peminjaman, barang) {
    if (peminjaman.length === 0) {
        return `
            <tr>
                <td colspan="7" class="p-8 text-center text-gray-400">
                    <i class="fas fa-inbox text-3xl mb-2 block opacity-50"></i>
                    Belum ada data peminjaman
                </td>
            </tr>
        `;
    }

    return peminjaman.map(item => {
        const barangItem = barang.find(b => b.kode === item.kodeBarang);
        const statusClass = item.status === 'Dipinjam' ? 'badge-warning' : 'badge-success';
        const statusText = item.status === 'Dipinjam' ? '⏳ Dipinjam' : '✓ Dikembalikan';

        return `
            <tr class="table-row hover:bg-gray-800 border-b border-gray-700">
                <td class="p-4 font-semibold text-white">${item.namaPeminjam}</td>
                <td class="p-4 text-blue-400">${barangItem ? barangItem.nama : 'Unknown'}</td>
                <td class="p-4 text-center font-semibold">${item.jumlah}</td>
                <td class="p-4 text-gray-300">${item.tanggalPinjam}</td>
                <td class="p-4 text-gray-300">${item.tanggalKembali}</td>
                <td class="p-4 text-center">
                    <span class="badge ${statusClass}">${statusText}</span>
                </td>
                <td class="p-4 text-center">
                    ${item.status === 'Dipinjam' ? `
                        <button class="return-btn bg-green-600 hover:bg-green-500 text-white px-4 py-1 rounded-lg text-sm transition" data-id="${item.id}">
                            <i class="fas fa-check mr-1"></i>Kembalikan
                        </button>
                    ` : '-'}
                </td>
            </tr>
        `;
    }).join('');
}

export function init(storage) {
    let peminjaman = storage.getPeminjaman();
    let barang = storage.getBarang();

    const updateTable = () => {
        document.getElementById('peminjaman-table-body').innerHTML = renderTableRows(peminjaman, barang);
        attachEventListeners();
    };

    const attachEventListeners = () => {
        document.querySelectorAll('.return-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = peminjaman.find(p => p.id == id);
                if (item) {
                    item.status = 'Dikembalikan';
                    storage.updateStock(item.kodeBarang, item.jumlah, 'add');
                    storage.savePeminjaman(peminjaman);
                    updateTable();
                }
            });
        });
    };

    document.getElementById('add-peminjaman-btn').addEventListener('click', () => {
        document.getElementById('peminjaman-form-element').reset();
        document.getElementById('peminjaman-id').value = '';
        document.getElementById('form-title').textContent = 'Tambah Peminjaman';
        document.getElementById('peminjaman-form').classList.remove('hidden');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        document.getElementById('peminjaman-form').classList.add('hidden');
    });

    document.getElementById('peminjaman-form-element').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('peminjaman-id').value;
        const namaPeminjam = document.getElementById('nama-peminjam').value;
        const kodeBarang = document.getElementById('barang-select').value;
        const jumlah = parseInt(document.getElementById('jumlah').value);
        const tanggalPinjam = document.getElementById('tanggal-pinjam').value;
        const tanggalKembali = document.getElementById('tanggal-kembali').value;

        const barangItem = barang.find(b => b.kode === kodeBarang);
        if (!barangItem || barangItem.stok < jumlah) {
            alert('Stok tidak cukup');
            return;
        }

        if (id) {
            // Edit (not implemented for simplicity)
        } else {
            // Add
            const newId = peminjaman.length > 0 ? Math.max(...peminjaman.map(p => p.id)) + 1 : 1;
            peminjaman.push({ id: newId, namaPeminjam, kodeBarang, jumlah, tanggalPinjam, tanggalKembali, status: 'Dipinjam' });
            storage.updateStock(kodeBarang, jumlah, 'subtract');
        }
        storage.savePeminjaman(peminjaman);
        document.getElementById('peminjaman-form').classList.add('hidden');
        updateTable();
    });

    updateTable();
}

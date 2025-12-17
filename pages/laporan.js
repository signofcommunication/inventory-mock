// pages/laporan.js - Laporan page
export function render(storage) {
    return `
        <div>
            <h1 class="text-3xl font-bold text-white mb-2">Laporan</h1>
            <p class="text-gray-400 mb-8">Generate laporan inventaris dengan filter tanggal</p>

            <div class="card p-6 rounded-xl mb-8">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-semibold text-gray-300 mb-2">
                            <i class="fas fa-file-alt mr-2"></i>Jenis Laporan
                        </label>
                        <select id="jenis-laporan" class="w-full px-4 py-2 form-input rounded-lg outline-none">
                            <option value="masuk">Barang Masuk</option>
                            <option value="keluar">Barang Keluar</option>
                            <option value="peminjaman">Peminjaman</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-300 mb-2">
                            <i class="fas fa-calendar mr-2"></i>Tanggal Mulai
                        </label>
                        <input type="date" id="tanggal-mulai" class="w-full px-4 py-2 form-input rounded-lg outline-none">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-300 mb-2">
                            <i class="fas fa-calendar mr-2"></i>Tanggal Akhir
                        </label>
                        <input type="date" id="tanggal-akhir" class="w-full px-4 py-2 form-input rounded-lg outline-none">
                    </div>
                    <div class="flex items-end gap-2">
                        <button id="filter-btn" class="btn-primary text-white px-6 py-2 rounded-lg font-semibold flex-1 flex items-center justify-center">
                            <i class="fas fa-filter mr-2"></i>Filter
                        </button>
                        <button id="export-btn" class="btn-secondary text-white px-6 py-2 rounded-lg font-semibold flex-1 flex items-center justify-center">
                            <i class="fas fa-download mr-2"></i>Export
                        </button>
                    </div>
                </div>
            </div>

            <div class="card rounded-xl overflow-hidden">
                <div class="overflow-x-auto">
                    <div id="laporan-content"></div>
                </div>
            </div>
        </div>
    `;
}

export function init(storage) {
    const barangMasuk = storage.getBarangMasuk();
    const barangKeluar = storage.getBarangKeluar();
    const peminjaman = storage.getPeminjaman();
    const supplier = storage.getSupplier();
    const barang = storage.getBarang();

    const filterBtn = document.getElementById('filter-btn');
    const exportBtn = document.getElementById('export-btn');
    const jenisLaporan = document.getElementById('jenis-laporan');
    const tanggalMulai = document.getElementById('tanggal-mulai');
    const tanggalAkhir = document.getElementById('tanggal-akhir');
    const content = document.getElementById('laporan-content');

    const renderLaporan = (data, type) => {
        if (data.length === 0) {
            content.innerHTML = `
                <div class="p-8 text-center text-gray-400">
                    <i class="fas fa-inbox text-3xl mb-2 block opacity-50"></i>
                    Tidak ada data laporan
                </div>
            `;
            return;
        }

        let html = '<table class="w-full"><thead><tr class="border-b border-gray-700 bg-gray-800 bg-opacity-50">';
        if (type === 'masuk') {
            html += '<th class="p-4 text-left">Supplier</th><th class="p-4 text-left">Barang</th><th class="p-4 text-center">Jumlah</th><th class="p-4 text-left">Tanggal</th>';
        } else if (type === 'keluar') {
            html += '<th class="p-4 text-left">Barang</th><th class="p-4 text-center">Jumlah</th><th class="p-4 text-left">Tanggal</th><th class="p-4 text-left">Keterangan</th>';
        } else if (type === 'peminjaman') {
            html += '<th class="p-4 text-left">Nama Peminjam</th><th class="p-4 text-left">Barang</th><th class="p-4 text-center">Jumlah</th><th class="p-4 text-left">Tgl Pinjam</th><th class="p-4 text-center">Status</th>';
        }
        html += '</tr></thead><tbody>';

        data.forEach(item => {
            html += '<tr class="table-row hover:bg-gray-800 border-b border-gray-700">';
            if (type === 'masuk') {
                const supp = supplier.find(s => s.id == item.supplierId);
                const brg = barang.find(b => b.kode === item.kodeBarang);
                html += `<td class="p-4 font-semibold text-white">${supp ? supp.nama : 'Unknown'}</td><td class="p-4 text-blue-400">${brg ? brg.nama : 'Unknown'}</td><td class="p-4 text-center text-green-400 font-semibold">${item.jumlah}</td><td class="p-4 text-gray-300">${item.tanggal}</td>`;
            } else if (type === 'keluar') {
                const brg = barang.find(b => b.kode === item.kodeBarang);
                html += `<td class="p-4 font-semibold text-white">${brg ? brg.nama : 'Unknown'}</td><td class="p-4 text-center text-red-400 font-semibold">${item.jumlah}</td><td class="p-4 text-gray-300">${item.tanggal}</td><td class="p-4 text-gray-400 text-sm">${item.keterangan || '-'}</td>`;
            } else if (type === 'peminjaman') {
                const brg = barang.find(b => b.kode === item.kodeBarang);
                const statusBadge = item.status === 'Dipinjam' ? '<span class="badge badge-warning">⏳ Dipinjam</span>' : '<span class="badge badge-success">✓ Dikembalikan</span>';
                html += `<td class="p-4 font-semibold text-white">${item.namaPeminjam}</td><td class="p-4 text-blue-400">${brg ? brg.nama : 'Unknown'}</td><td class="p-4 text-center font-semibold">${item.jumlah}</td><td class="p-4 text-gray-300">${item.tanggalPinjam}</td><td class="p-4 text-center">${statusBadge}</td>`;
            }
            html += '</tr>';
        });
        html += '</tbody></table>';
        content.innerHTML = html;
    };

    const filterData = () => {
        const type = jenisLaporan.value;
        const start = tanggalMulai.value;
        const end = tanggalAkhir.value;
        let data = [];
        if (type === 'masuk') {
            data = barangMasuk;
        } else if (type === 'keluar') {
            data = barangKeluar;
        } else if (type === 'peminjaman') {
            data = peminjaman;
        }
        if (start && end) {
            data = data.filter(item => {
                const date = type === 'peminjaman' ? item.tanggalPinjam : item.tanggal;
                return date >= start && date <= end;
            });
        }
        renderLaporan(data, type);
    };

    filterBtn.addEventListener('click', filterData);
    exportBtn.addEventListener('click', () => {
        const type = jenisLaporan.value;
        const typeNames = {
            'masuk': 'Laporan Barang Masuk',
            'keluar': 'Laporan Barang Keluar',
            'peminjaman': 'Laporan Peminjaman'
        };
        alert(`Export PDF: ${typeNames[type]}\n\nFungsi export ke PDF adalah mock. Pada aplikasi production, akan generate PDF yang sebenarnya.`);
    });

    // Initial render
    filterData();
}

// pages/dashboard.js - Dashboard page
export function render(storage) {
    const barang = storage.getBarang();
    const barangMasuk = storage.getBarangMasuk();
    const barangKeluar = storage.getBarangKeluar();
    const peminjaman = storage.getPeminjaman();

    const totalBarang = barang.length;
    const totalMasuk = barangMasuk.reduce((sum, item) => sum + item.jumlah, 0);
    const totalKeluar = barangKeluar.reduce((sum, item) => sum + item.jumlah, 0);
    const totalPeminjamanAktif = peminjaman.filter(p => p.status === 'Dipinjam').length;
    const totalStokBarang = barang.reduce((sum, item) => sum + item.stok, 0);

    return `
        <div>
            <h1 class="text-3xl font-bold mb-2 text-white">Dashboard</h1>
            <p class="text-gray-400 mb-8">Selamat datang kembali! Berikut adalah ringkasan inventaris Anda.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <!-- Total Barang -->
                <div class="stat-card p-6 rounded-xl">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm font-medium mb-1">Total Jenis Barang</p>
                            <p class="text-3xl font-bold text-white">${totalBarang}</p>
                            <p class="text-xs text-gray-500 mt-2">SKU terdaftar</p>
                        </div>
                        <div class="w-12 h-12 rounded-full bg-blue-500 bg-opacity-20 flex items-center justify-center">
                            <i class="fas fa-cube text-2xl text-blue-400"></i>
                        </div>
                    </div>
                </div>

                <!-- Total Stok -->
                <div class="stat-card p-6 rounded-xl" style="border-left-color: #10B981;">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm font-medium mb-1">Total Stok</p>
                            <p class="text-3xl font-bold text-white">${totalStokBarang}</p>
                            <p class="text-xs text-gray-500 mt-2">Unit tersedia</p>
                        </div>
                        <div class="w-12 h-12 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                            <i class="fas fa-boxes text-2xl text-green-400"></i>
                        </div>
                    </div>
                </div>

                <!-- Barang Masuk -->
                <div class="stat-card p-6 rounded-xl" style="border-left-color: #10B981;">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm font-medium mb-1">Barang Masuk</p>
                            <p class="text-3xl font-bold text-white">${totalMasuk}</p>
                            <p class="text-xs text-gray-500 mt-2">Unit bulan ini</p>
                        </div>
                        <div class="w-12 h-12 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                            <i class="fas fa-arrow-down text-2xl text-green-400"></i>
                        </div>
                    </div>
                </div>

                <!-- Barang Keluar -->
                <div class="stat-card p-6 rounded-xl" style="border-left-color: #EF4444;">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm font-medium mb-1">Barang Keluar</p>
                            <p class="text-3xl font-bold text-white">${totalKeluar}</p>
                            <p class="text-xs text-gray-500 mt-2">Unit bulan ini</p>
                        </div>
                        <div class="w-12 h-12 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
                            <i class="fas fa-arrow-up text-2xl text-red-400"></i>
                        </div>
                    </div>
                </div>

                <!-- Peminjaman Aktif -->
                <div class="stat-card p-6 rounded-xl col-span-1 md:col-span-2 lg:col-span-4" style="border-left-color: #F59E0B;">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-400 text-sm font-medium mb-1">Peminjaman Aktif</p>
                            <p class="text-3xl font-bold text-white">${totalPeminjamanAktif}</p>
                            <p class="text-xs text-gray-500 mt-2">Menunggu pengembalian</p>
                        </div>
                        <div class="w-12 h-12 rounded-full bg-amber-500 bg-opacity-20 flex items-center justify-center">
                            <i class="fas fa-hand-holding-box text-2xl text-amber-400"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Stats -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Aktivitas Terbaru -->
                <div class="card p-6 rounded-xl">
                    <h3 class="text-lg font-bold text-white mb-4">
                        <i class="fas fa-history mr-2 text-blue-400"></i>
                        Aktivitas Terbaru
                    </h3>
                    <div class="space-y-3">
                        ${renderActivityFeed(barangMasuk, barangKeluar, peminjaman)}
                    </div>
                </div>

                <!-- Summary Info -->
                <div class="card p-6 rounded-xl">
                    <h3 class="text-lg font-bold text-white mb-4">
                        <i class="fas fa-info-circle mr-2 text-green-400"></i>
                        Ringkasan
                    </h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-center pb-3 border-b border-gray-800">
                            <span class="text-gray-400">Rata-rata Stok per Item</span>
                            <span class="text-white font-semibold">${(totalStokBarang / Math.max(totalBarang, 1)).toFixed(2)}</span>
                        </div>
                        <div class="flex justify-between items-center pb-3 border-b border-gray-800">
                            <span class="text-gray-400">Status Sistem</span>
                            <span class="badge badge-success">
                                <i class="fas fa-circle text-xs mr-1"></i>
                                Aktif
                            </span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-400">Last Update</span>
                            <span class="text-white font-semibold text-sm">${new Date().toLocaleDateString('id-ID')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderActivityFeed(barangMasuk, barangKeluar, peminjaman) {
    const activities = [];

    barangMasuk.slice(-3).reverse().forEach(item => {
        activities.push({
            type: 'masuk',
            text: `Barang masuk: ${item.jumlah} unit`,
            date: item.tanggal,
            icon: 'fa-arrow-down text-green-400'
        });
    });

    barangKeluar.slice(-3).reverse().forEach(item => {
        activities.push({
            type: 'keluar',
            text: `Barang keluar: ${item.jumlah} unit`,
            date: item.tanggal,
            icon: 'fa-arrow-up text-red-400'
        });
    });

    peminjaman.slice(-3).reverse().forEach(item => {
        activities.push({
            type: 'pinjam',
            text: `${item.namaPeminjam} meminjam ${item.jumlah} unit`,
            date: item.tanggalPinjam,
            icon: 'fa-hand-holding-box text-amber-400'
        });
    });

    if (activities.length === 0) {
        return '<p class="text-gray-500 text-sm">Belum ada aktivitas</p>';
    }

    return activities.slice(0, 5).map(activity => `
        <div class="flex items-center space-x-3 p-2 rounded hover:bg-gray-800 transition">
            <div class="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                <i class="fas ${activity.icon} text-sm"></i>
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-300">${activity.text}</p>
                <p class="text-xs text-gray-500">${activity.date}</p>
            </div>
        </div>
    `).join('');
}

export function init(storage) {
    // Dashboard initialization
}

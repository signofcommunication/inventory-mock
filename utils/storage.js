// utils/storage.js - LocalStorage management
export class Storage {
    constructor() {
        this.initData();
    }

    initData() {
        if (!localStorage.getItem('barang')) {
            localStorage.setItem('barang', JSON.stringify([]));
        }
        if (!localStorage.getItem('supplier')) {
            localStorage.setItem('supplier', JSON.stringify([]));
        }
        if (!localStorage.getItem('peminjaman')) {
            localStorage.setItem('peminjaman', JSON.stringify([]));
        }
        if (!localStorage.getItem('barangMasuk')) {
            localStorage.setItem('barangMasuk', JSON.stringify([]));
        }
        if (!localStorage.getItem('barangKeluar')) {
            localStorage.setItem('barangKeluar', JSON.stringify([]));
        }
        if (!localStorage.getItem('user')) {
            localStorage.setItem('user', JSON.stringify({ username: 'admin', password: 'admin' }));
        }
        if (!localStorage.getItem('currentUser')) {
            localStorage.setItem('currentUser', JSON.stringify(null));
        }
    }

    // User management
    getUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }

    login(username, password) {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user.username === username && user.password === password) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return true;
        }
        return false;
    }

    logout() {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }

    updatePassword(oldPassword, newPassword) {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user.password === oldPassword) {
            user.password = newPassword;
            localStorage.setItem('user', JSON.stringify(user));
            return true;
        }
        return false;
    }

    // Barang
    getBarang() {
        return JSON.parse(localStorage.getItem('barang'));
    }

    saveBarang(barang) {
        localStorage.setItem('barang', JSON.stringify(barang));
    }

    // Supplier
    getSupplier() {
        return JSON.parse(localStorage.getItem('supplier'));
    }

    saveSupplier(supplier) {
        localStorage.setItem('supplier', JSON.stringify(supplier));
    }

    // Peminjaman
    getPeminjaman() {
        return JSON.parse(localStorage.getItem('peminjaman'));
    }

    savePeminjaman(peminjaman) {
        localStorage.setItem('peminjaman', JSON.stringify(peminjaman));
    }

    // Barang Masuk
    getBarangMasuk() {
        return JSON.parse(localStorage.getItem('barangMasuk'));
    }

    saveBarangMasuk(barangMasuk) {
        localStorage.setItem('barangMasuk', JSON.stringify(barangMasuk));
    }

    // Barang Keluar
    getBarangKeluar() {
        return JSON.parse(localStorage.getItem('barangKeluar'));
    }

    saveBarangKeluar(barangKeluar) {
        localStorage.setItem('barangKeluar', JSON.stringify(barangKeluar));
    }

    // Utility to update stock
    updateStock(kodeBarang, jumlah, operation) {
        const barang = this.getBarang();
        const item = barang.find(b => b.kode === kodeBarang);
        if (item) {
            if (operation === 'add') {
                item.stok += jumlah;
            } else if (operation === 'subtract') {
                item.stok -= jumlah;
            }
            this.saveBarang(barang);
        }
    }
}

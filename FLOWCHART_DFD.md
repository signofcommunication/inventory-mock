# 📊 Flowchart & DFD - Sistem Informasi Inventaris

## 📋 Daftar Proses Bisnis

1. Proses Login
2. Proses Manajemen Data Barang
3. Proses Manajemen Supplier
4. Proses Peminjaman Barang
5. Proses Barang Masuk
6. Proses Barang Keluar
7. Proses Laporan
8. Proses Ganti Password

---

## 1️⃣ PROSES LOGIN (Authentication)

### Flowchart - Proses Login

```mermaid
flowchart TD
    Start([Mulai]) --> Input[Input Username & Password]
    Input --> Validate{Validasi Input<br/>Tidak Kosong?}
    Validate -->|Tidak| Error1[❌ Tampilkan Error]
    Error1 --> Input
    Validate -->|Ya| CheckAuth{Username & Password<br/>Cocok?}
    CheckAuth -->|Tidak| Error2[❌ Login Gagal]
    Error2 --> Input
    CheckAuth -->|Ya| CreateSession[✅ Buat Session User]
    CreateSession --> SaveLocalStorage[Simpan User ke LocalStorage]
    SaveLocalStorage --> ShowDashboard[Tampilkan Dashboard]
    ShowDashboard --> End([Selesai])

    style Start fill:#90EE90
    style End fill:#FFB6C6
    style Error1 fill:#FF6B6B
    style Error2 fill:#FF6B6B
    style CheckAuth fill:#FFE4B5
    style CreateSession fill:#87CEEB
```

### DFD - Proses Login (Level 1)

```mermaid
graph LR
    User["👤 User"]
    System["🖥️ Sistem Login"]
    DB["💾 LocalStorage"]
    Dashboard["📊 Dashboard"]

    User -->|Input Username/Password| System
    System -->|Query Username/Password| DB
    DB -->|Return User Data| System
    System -->|Validasi| System
    System -->|User Valid| Dashboard
    System -->|Session Created| DB

    style User fill:#FFE4B5
    style System fill:#87CEEB
    style DB fill:#DDA0DD
    style Dashboard fill:#90EE90
```

### DFD - Level 2 (Rinci)

```mermaid
graph LR
    User["👤 User"]
    InputForm["📝 Input Form"]
    Validator["✔️ Validator"]
    AuthService["🔐 Auth Service"]
    DB["💾 User DB"]
    SessionMgr["📋 Session Manager"]
    Dashboard["📊 Dashboard"]

    User -->|Username/Password| InputForm
    InputForm -->|Form Data| Validator
    Validator -->|Valid| AuthService
    Validator -->|Invalid| InputForm
    AuthService -->|Query| DB
    DB -->|User Record| AuthService
    AuthService -->|Match| SessionMgr
    SessionMgr -->|Create Token| Dashboard

    style InputForm fill:#FFE4B5
    style Validator fill:#FFD700
    style AuthService fill:#87CEEB
    style DB fill:#DDA0DD
    style SessionMgr fill:#98FB98
```

---

## 2️⃣ PROSES MANAJEMEN DATA BARANG

### Flowchart - Manajemen Barang

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Operasi}

    Menu -->|Lihat| Read[Tampilkan Daftar Barang]
    Menu -->|Tambah| Create[Input Data Barang Baru]
    Menu -->|Edit| Update[Edit Data Barang]
    Menu -->|Hapus| Delete[Hapus Data Barang]
    Menu -->|Cari| Search[Cari Barang]

    Read --> Display[📊 Tampilkan Table]
    Display --> End1([Kembali ke Menu])

    Create --> Input1[Input Nama, Kategori, Stok]
    Input1 --> Val1{Data Valid?}
    Val1 -->|Tidak| Error1[❌ Tampilkan Error]
    Error1 --> Input1
    Val1 -->|Ya| Save1[Simpan ke DB]
    Save1 --> UpdateUI1[Update Table]
    UpdateUI1 --> Success1[✅ Data Ditambahkan]
    Success1 --> End1

    Update --> Display2[Pilih Barang untuk Edit]
    Display2 --> Input2[Edit Data Barang]
    Input2 --> Val2{Data Valid?}
    Val2 -->|Tidak| Error2[❌ Tampilkan Error]
    Error2 --> Input2
    Val2 -->|Ya| Save2[Update di DB]
    Save2 --> UpdateUI2[Refresh Table]
    UpdateUI2 --> Success2[✅ Data Diupdate]
    Success2 --> End1

    Delete --> Display3[Pilih Barang untuk Hapus]
    Display3 --> Confirm{Konfirmasi?}
    Confirm -->|Tidak| End1
    Confirm -->|Ya| Delete2[Hapus dari DB]
    Delete2 --> UpdateUI3[Refresh Table]
    UpdateUI3 --> Success3[✅ Data Dihapus]
    Success3 --> End1

    Search --> InputSearch[Input Kata Kunci]
    InputSearch --> Filter[Filter Data]
    Filter --> DisplaySearch[📊 Tampilkan Hasil]
    DisplaySearch --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style Menu fill:#FFE4B5
    style Success1 fill:#87CEEB
    style Success2 fill:#87CEEB
    style Success3 fill:#87CEEB
```

### DFD - Manajemen Barang (Level 1)

```mermaid
graph LR
    User["👤 User"]
    BarangUI["📦 Barang Module"]
    BarangDB["💾 Barang Storage"]
    Report["📊 Report"]

    User -->|CRUD Barang| BarangUI
    BarangUI -->|Save/Update/Delete| BarangDB
    BarangDB -->|Return Data| BarangUI
    BarangUI -->|Generate| Report

    style User fill:#FFE4B5
    style BarangUI fill:#87CEEB
    style BarangDB fill:#DDA0DD
    style Report fill:#90EE90
```

### DFD - Level 2 (Rinci)

```mermaid
graph LR
    User["👤 User"]
    InputForm["📝 Form Input"]
    Validator["✔️ Validator"]
    BarangService["📦 Barang Service"]
    BarangDB["💾 Barang DB"]
    StockMgr["📊 Stock Manager"]
    Cache["⚡ Cache"]
    Display["📺 Display Table"]

    User -->|Input Barang| InputForm
    InputForm -->|Form Data| Validator
    Validator -->|Valid| BarangService
    BarangService -->|Save| BarangDB
    BarangDB -->|Stock Update| StockMgr
    StockMgr -->|Cache Update| Cache
    Cache -->|Data| Display
    Display -->|Result| User

    style InputForm fill:#FFE4B5
    style Validator fill:#FFD700
    style BarangService fill:#87CEEB
    style BarangDB fill:#DDA0DD
    style StockMgr fill:#98FB98
    style Display fill:#FFB6C6
```

---

## 3️⃣ PROSES MANAJEMEN SUPPLIER

### Flowchart - Manajemen Supplier

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Operasi}

    Menu -->|Lihat| Read[Tampilkan Daftar Supplier]
    Menu -->|Tambah| Create[Input Data Supplier Baru]
    Menu -->|Edit| Update[Edit Data Supplier]
    Menu -->|Hapus| Delete[Hapus Data Supplier]

    Read --> Display[📊 Tampilkan Cards]
    Display --> End1([Kembali])

    Create --> Input1[Input Nama, Alamat, Telepon, Email]
    Input1 --> Val1{Data Valid?}
    Val1 -->|Tidak| Error1[❌ Error]
    Error1 --> Input1
    Val1 -->|Ya| CheckDup{Supplier Sudah Ada?}
    CheckDup -->|Ya| Error2[❌ Duplicate]
    Error2 --> Input1
    CheckDup -->|Tidak| Save1[Simpan Supplier]
    Save1 --> UpdateUI1[Refresh Cards]
    UpdateUI1 --> Success1[✅ Supplier Ditambahkan]
    Success1 --> End1

    Update --> Select[Pilih Supplier]
    Select --> Input2[Edit Data]
    Input2 --> Val2{Valid?}
    Val2 -->|Tidak| Error3[❌ Error]
    Error3 --> Input2
    Val2 -->|Ya| Save2[Update Supplier]
    Save2 --> UpdateUI2[Refresh Cards]
    UpdateUI2 --> Success2[✅ Updated]
    Success2 --> End1

    Delete --> Select2[Pilih Supplier]
    Select2 --> Confirm{Konfirmasi?}
    Confirm -->|Tidak| End1
    Confirm -->|Ya| CheckRef{Ada Referensi?}
    CheckRef -->|Ya| Error4[❌ Tidak Bisa Hapus]
    Error4 --> End1
    CheckRef -->|Tidak| Delete2[Hapus Supplier]
    Delete2 --> UpdateUI3[Refresh]
    UpdateUI3 --> Success3[✅ Dihapus]
    Success3 --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style Success1 fill:#87CEEB
    style Success2 fill:#87CEEB
    style Success3 fill:#87CEEB
```

### DFD - Manajemen Supplier (Level 1)

```mermaid
graph LR
    User["👤 User"]
    SupplierUI["🏢 Supplier Module"]
    SupplierDB["💾 Supplier Storage"]
    BarangDB["📦 Barang DB"]

    User -->|CRUD Supplier| SupplierUI
    SupplierUI -->|Save/Update/Delete| SupplierDB
    SupplierUI -->|Check Reference| BarangDB
    SupplierDB -->|Return Data| SupplierUI

    style User fill:#FFE4B5
    style SupplierUI fill:#87CEEB
    style SupplierDB fill:#DDA0DD
    style BarangDB fill:#FFD700
```

---

## 4️⃣ PROSES PEMINJAMAN BARANG

### Flowchart - Peminjaman Barang

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Operasi}

    Menu -->|Lihat| Read[Tampilkan Daftar Peminjaman]
    Menu -->|Buat| Create[Form Peminjaman Baru]
    Menu -->|Kembalikan| Return[Proses Pengembalian]
    Menu -->|Hapus| Delete[Hapus Peminjaman]

    Read --> Display[📊 Filter by Status]
    Display --> End1([Kembali])

    Create --> Input1[Input Nama, Barang, Qty, Tgl]
    Input1 --> Val1{Data Valid?}
    Val1 -->|Tidak| Error1[❌ Error]
    Error1 --> Input1
    Val1 -->|Ya| CheckStock{Stok Cukup?}
    CheckStock -->|Tidak| Error2[❌ Stok Tidak Cukup]
    Error2 --> End1
    CheckStock -->|Ya| DeductStock[🔴 Kurangi Stok Barang]
    DeductStock --> SavePinjam[Simpan Peminjaman]
    SavePinjam --> CreateActivity[Log Aktivitas]
    CreateActivity --> Success1[✅ Peminjaman Dibuat]
    Success1 --> UpdateUI1[Refresh Table]
    UpdateUI1 --> End1

    Return --> SelectPinjam[Pilih Peminjaman]
    SelectPinjam --> UpdateStatus[Status = Dikembalikan]
    UpdateStatus --> AddStock[🟢 Tambah Stok Barang]
    AddStock --> UpdatePinjam[Update Peminjaman]
    UpdatePinjam --> CreateActivity2[Log Aktivitas]
    CreateActivity2 --> Success2[✅ Barang Dikembalikan]
    Success2 --> UpdateUI2[Refresh]
    UpdateUI2 --> End1

    Delete --> SelectDel[Pilih Peminjaman]
    SelectDel --> Confirm{Konfirmasi?}
    Confirm -->|Tidak| End1
    Confirm -->|Ya| Delete2[Hapus Record]
    Delete2 --> UpdateUI3[Refresh]
    UpdateUI3 --> Success3[✅ Dihapus]
    Success3 --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style CheckStock fill:#FFE4B5
    style DeductStock fill:#FF6B6B
    style AddStock fill:#90EE90
    style Success1 fill:#87CEEB
    style Success2 fill:#87CEEB
```

### DFD - Peminjaman Barang (Level 1)

```mermaid
graph LR
    User["👤 User"]
    PinjamanUI["🤝 Peminjaman Module"]
    PinjamanDB["💾 Peminjaman DB"]
    BarangDB["📦 Barang DB"]
    ActivityLog["📝 Activity Log"]

    User -->|Create/Return| PinjamanUI
    PinjamanUI -->|Check Stock| BarangDB
    BarangDB -->|Update Stock| BarangDB
    PinjamanUI -->|Save| PinjamanDB
    PinjamanUI -->|Log| ActivityLog

    style User fill:#FFE4B5
    style PinjamanUI fill:#87CEEB
    style PinjamanDB fill:#DDA0DD
    style BarangDB fill:#FFD700
    style ActivityLog fill:#98FB98
```

### DFD - Level 2 (Rinci)

```mermaid
graph LR
    User["👤 User"]
    InputForm["📝 Form"]
    Validator["✔️ Validator"]
    StockCheck["📦 Stock Check"]
    PinjamanService["🤝 Service"]
    BarangDB["📦 Barang DB"]
    PinjamanDB["💾 Peminjaman DB"]
    StockMgr["📊 Stock Manager"]
    ActivityLog["📝 Log"]

    User -->|Input| InputForm
    InputForm -->|Validate| Validator
    Validator -->|Check Stock| StockCheck
    StockCheck -->|Query| BarangDB
    BarangDB -->|Stock Level| StockCheck
    StockCheck -->|OK| PinjamanService
    PinjamanService -->|Save| PinjamanDB
    PinjamanService -->|Update| StockMgr
    StockMgr -->|Deduct| BarangDB
    PinjamanService -->|Record| ActivityLog

    style InputForm fill:#FFE4B5
    style StockCheck fill:#FFE4B5
    style PinjamanService fill:#87CEEB
    style BarangDB fill:#FFD700
    style ActivityLog fill:#98FB98
```

---

## 5️⃣ PROSES BARANG MASUK

### Flowchart - Barang Masuk

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Operasi}

    Menu -->|Lihat| Read[Tampilkan Daftar Masuk]
    Menu -->|Input| Create[Form Barang Masuk]
    Menu -->|Edit| Update[Edit Barang Masuk]
    Menu -->|Hapus| Delete[Hapus Barang Masuk]

    Read --> Display[📊 Tampilkan Tabel]
    Display --> End1([Kembali])

    Create --> Input1[Input Barang, Qty, Supplier, Tgl]
    Input1 --> Val1{Data Valid?}
    Val1 -->|Tidak| Error1[❌ Error]
    Error1 --> Input1
    Val1 -->|Ya| CheckBarang{Barang Ada?}
    CheckBarang -->|Tidak| CreateBarang[Buat Barang Baru]
    CreateBarang --> AddStock1[➕ Tambah Stok]
    CheckBarang -->|Ya| AddStock1
    AddStock1 --> SaveMasuk[Simpan Record Masuk]
    SaveMasuk --> UpdateUI1[Refresh Tabel]
    UpdateUI1 --> CreateActivity[Log Aktivitas]
    CreateActivity --> Success1[✅ Barang Masuk]
    Success1 --> End1

    Update --> Select[Pilih Record]
    Select --> Input2[Edit Data]
    Input2 --> Val2{Valid?}
    Val2 -->|Tidak| Error2[❌ Error]
    Error2 --> Input2
    Val2 -->|Ya| ReverseStock[↩️ Kembalikan Stok Lama]
    ReverseStock --> UpdateStockNew[➕ Tambah Stok Baru]
    UpdateStockNew --> SaveUpdate[Update Record]
    SaveUpdate --> Success2[✅ Updated]
    Success2 --> End1

    Delete --> Select2[Pilih Record]
    Select2 --> Confirm{Konfirmasi?}
    Confirm -->|Tidak| End1
    Confirm -->|Ya| ReverseStockDel[↩️ Kembalikan Stok]
    ReverseStockDel --> DeleteRecord[Hapus Record]
    DeleteRecord --> Success3[✅ Dihapus]
    Success3 --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style AddStock1 fill:#90EE90
    style Success1 fill:#87CEEB
    style Success2 fill:#87CEEB
```

### DFD - Barang Masuk (Level 1)

```mermaid
graph LR
    User["👤 User"]
    MasukUI["⬇️ Barang Masuk Module"]
    SupplierDB["🏢 Supplier DB"]
    BarangDB["📦 Barang DB"]
    MasukDB["💾 Masuk DB"]
    ActivityLog["📝 Activity Log"]

    User -->|Input| MasukUI
    MasukUI -->|Check Supplier| SupplierDB
    MasukUI -->|Create/Update Barang| BarangDB
    MasukUI -->|Add Stock| BarangDB
    MasukUI -->|Save| MasukDB
    MasukUI -->|Log| ActivityLog

    style User fill:#FFE4B5
    style MasukUI fill:#87CEEB
    style SupplierDB fill:#FFD700
    style BarangDB fill:#FFD700
    style MasukDB fill:#DDA0DD
```

---

## 6️⃣ PROSES BARANG KELUAR

### Flowchart - Barang Keluar

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Operasi}

    Menu -->|Lihat| Read[Tampilkan Daftar Keluar]
    Menu -->|Input| Create[Form Barang Keluar]
    Menu -->|Edit| Update[Edit Barang Keluar]
    Menu -->|Hapus| Delete[Hapus Barang Keluar]

    Read --> Display[📊 Tampilkan Tabel]
    Display --> End1([Kembali])

    Create --> Input1[Input Barang, Qty, Keterangan, Tgl]
    Input1 --> Val1{Data Valid?}
    Val1 -->|Tidak| Error1[❌ Error]
    Error1 --> Input1
    Val1 -->|Ya| CheckStock{Stok Cukup?}
    CheckStock -->|Tidak| Error2[❌ Stok Tidak Cukup]
    Error2 --> End1
    CheckStock -->|Ya| DeductStock[🔴 Kurangi Stok]
    DeductStock --> SaveKeluar[Simpan Record Keluar]
    SaveKeluar --> UpdateUI1[Refresh Tabel]
    UpdateUI1 --> CreateActivity[Log Aktivitas]
    CreateActivity --> Success1[✅ Barang Keluar]
    Success1 --> End1

    Update --> Select[Pilih Record]
    Select --> Input2[Edit Data]
    Input2 --> Val2{Valid?}
    Val2 -->|Tidak| Error3[❌ Error]
    Error3 --> Input2
    Val2 -->|Ya| ReverseStock[➕ Kembalikan Stok Lama]
    ReverseStock --> CheckNewStock{Stok Cukup?}
    CheckNewStock -->|Tidak| Error4[❌ Stok Tidak Cukup]
    Error4 --> End1
    CheckNewStock -->|Ya| DeductNewStock[🔴 Kurangi Stok Baru]
    DeductNewStock --> SaveUpdate[Update Record]
    SaveUpdate --> Success2[✅ Updated]
    Success2 --> End1

    Delete --> Select2[Pilih Record]
    Select2 --> Confirm{Konfirmasi?}
    Confirm -->|Tidak| End1
    Confirm -->|Ya| RestoreStock[➕ Restore Stok]
    RestoreStock --> DeleteRecord[Hapus Record]
    DeleteRecord --> Success3[✅ Dihapus]
    Success3 --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style CheckStock fill:#FFE4B5
    style DeductStock fill:#FF6B6B
    style Success1 fill:#87CEEB
```

### DFD - Barang Keluar (Level 1)

```mermaid
graph LR
    User["👤 User"]
    KeluarUI["⬆️ Barang Keluar Module"]
    BarangDB["📦 Barang DB"]
    KeluarDB["💾 Keluar DB"]
    ActivityLog["📝 Activity Log"]

    User -->|Input| KeluarUI
    KeluarUI -->|Check Stock| BarangDB
    KeluarUI -->|Deduct Stock| BarangDB
    KeluarUI -->|Save| KeluarDB
    KeluarUI -->|Log| ActivityLog

    style User fill:#FFE4B5
    style KeluarUI fill:#87CEEB
    style BarangDB fill:#FFD700
    style KeluarDB fill:#DDA0DD
```

---

## 7️⃣ PROSES LAPORAN

### Flowchart - Laporan

```mermaid
flowchart TD
    Start([Mulai]) --> Menu{Pilih Laporan}

    Menu -->|Barang Masuk| Report1[Laporan Barang Masuk]
    Menu -->|Barang Keluar| Report2[Laporan Barang Keluar]
    Menu -->|Peminjaman| Report3[Laporan Peminjaman]
    Menu -->|Stok| Report4[Laporan Stok Barang]

    Report1 --> Filter1[Filter Tanggal]
    Report2 --> Filter2[Filter Tanggal]
    Report3 --> Filter3[Filter Status/Tanggal]
    Report4 --> NoFilter[Stok Saat Ini]

    Filter1 --> Query1[Query dari DB]
    Filter2 --> Query2[Query dari DB]
    Filter3 --> Query3[Query dari DB]
    NoFilter --> Query4[Query dari DB]

    Query1 --> Aggregate1[Agregasi Data]
    Query2 --> Aggregate2[Agregasi Data]
    Query3 --> Aggregate3[Agregasi Data]
    Query4 --> Aggregate4[Agregasi Data]

    Aggregate1 --> Display1[📊 Tampilkan Tabel]
    Aggregate2 --> Display2[📊 Tampilkan Tabel]
    Aggregate3 --> Display3[📊 Tampilkan Tabel]
    Aggregate4 --> Display4[📊 Tampilkan Tabel]

    Display1 --> Export{Export?}
    Display2 --> Export
    Display3 --> Export
    Display4 --> Export

    Export -->|Ya| PDF[📄 Generate PDF]
    Export -->|Tidak| End1([Kembali])
    PDF --> Download[⬇️ Download]
    Download --> End1

    style Start fill:#90EE90
    style End1 fill:#FFB6C6
    style Export fill:#FFE4B5
    style PDF fill:#87CEEB
```

### DFD - Laporan (Level 1)

```mermaid
graph LR
    User["👤 User"]
    LaporanUI["📈 Laporan Module"]
    MasukDB["💾 Masuk DB"]
    KeluarDB["💾 Keluar DB"]
    PinjamanDB["💾 Peminjaman DB"]
    BarangDB["📦 Barang DB"]
    Report["📊 Report"]

    User -->|Select Report| LaporanUI
    LaporanUI -->|Query| MasukDB
    LaporanUI -->|Query| KeluarDB
    LaporanUI -->|Query| PinjamanDB
    LaporanUI -->|Query| BarangDB
    MasukDB -->|Data| Report
    KeluarDB -->|Data| Report
    PinjamanDB -->|Data| Report
    BarangDB -->|Data| Report
    Report -->|Result| User

    style User fill:#FFE4B5
    style LaporanUI fill:#87CEEB
    style Report fill:#90EE90
```

---

## 8️⃣ PROSES GANTI PASSWORD

### Flowchart - Ganti Password

```mermaid
flowchart TD
    Start([Mulai]) --> Input[Input Password Lama]
    Input --> Val1{Input Kosong?}
    Val1 -->|Ya| Error1[❌ Input Tidak Valid]
    Error1 --> Input
    Val1 -->|Tidak| Check{Password Cocok?}
    Check -->|Tidak| Error2[❌ Password Salah]
    Error2 --> Input
    Check -->|Ya| NewPass[Input Password Baru]
    NewPass --> Val2{Password Valid?}
    Val2 -->|Tidak| Error3[❌ Password Tidak Valid]
    Error3 --> NewPass
    Val2 -->|Ya| Confirm[Input Konfirmasi Password]
    Confirm --> Match{Cocok?}
    Match -->|Tidak| Error4[❌ Password Tidak Cocok]
    Error4 --> Confirm
    Match -->|Ya| Update[Update Password di DB]
    Update --> LogActivity[Log Aktivitas]
    Update --> Encrypt[🔐 Enkripsi Password]
    Encrypt --> Save[Simpan ke LocalStorage]
    Save --> Success[✅ Password Diubah]
    Success --> End([Selesai])

    style Start fill:#90EE90
    style End fill:#FFB6C6
    style Check fill:#FFE4B5
    style Match fill:#FFE4B5
    style Update fill:#87CEEB
    style Encrypt fill:#87CEEB
    style Success fill:#90EE90
```

### DFD - Ganti Password (Level 1)

```mermaid
graph LR
    User["👤 User"]
    PasswordUI["🔐 Password Module"]
    UserDB["👤 User DB"]
    ActivityLog["📝 Activity Log"]

    User -->|Input Old/New Password| PasswordUI
    PasswordUI -->|Verify| UserDB
    UserDB -->|Validate| PasswordUI
    PasswordUI -->|Update Password| UserDB
    PasswordUI -->|Log| ActivityLog

    style User fill:#FFE4B5
    style PasswordUI fill:#87CEEB
    style UserDB fill:#DDA0DD
    style ActivityLog fill:#98FB98
```

---

## 📊 CONTEXT DIAGRAM (Level 0)

```mermaid
graph LR
    Supplier["🏢 Supplier"]
    Admin["👤 Admin/User"]
    System["🖥️ Sistem Inventaris"]
    Report["📊 Report Output"]

    Supplier -->|Supply Data| System
    Admin -->|Input/Query| System
    System -->|Inventory Data| Report
    System -->|Status Update| Admin
    System -->|Feedback| Supplier

    style Supplier fill:#FFD700
    style Admin fill:#FFE4B5
    style System fill:#87CEEB
    style Report fill:#90EE90
```

---

## 📈 OVERVIEW DFD SELURUH SISTEM (Level 0)

```mermaid
graph TB
    subgraph External["🔹 External Entities"]
        Supplier["🏢 Supplier"]
        Admin["👤 Admin/Staff"]
        Manager["📋 Manager/Director"]
    end

    subgraph System["🖥️ SISTEM INVENTARIS"]
        Auth["🔐 Authentication"]
        BarangMgmt["📦 Barang Module"]
        SupplierMgmt["🏢 Supplier Module"]
        PinjamanMgmt["🤝 Peminjaman Module"]
        MasukMgmt["⬇️ Barang Masuk"]
        KeluarMgmt["⬆️ Barang Keluar"]
        ReportMgmt["📊 Laporan Module"]
        PasswordMgmt["🔐 Password Module"]
    end

    subgraph Database["💾 DATABASE"]
        UserDB["👤 User"]
        BarangDB["📦 Barang"]
        SupplierDB["🏢 Supplier"]
        PinjamanDB["🤝 Peminjaman"]
        MasukDB["⬇️ Masuk"]
        KeluarDB["⬆️ Keluar"]
        ActivityLog["📝 Activity Log"]
    end

    Admin -->|Login| Auth
    Auth -->|Verify| UserDB
    Admin -->|CRUD Barang| BarangMgmt
    BarangMgmt -->|Query/Save| BarangDB
    Supplier -->|Data Supplier| SupplierMgmt
    SupplierMgmt -->|Save| SupplierDB
    Admin -->|Buat Pinjaman| PinjamanMgmt
    PinjamanMgmt -->|Update Stock| BarangDB
    Admin -->|Input Masuk| MasukMgmt
    MasukMgmt -->|Add Stock| BarangDB
    Admin -->|Input Keluar| KeluarMgmt
    KeluarMgmt -->|Deduct Stock| BarangDB
    Manager -->|Request Report| ReportMgmt
    ReportMgmt -->|Query| BarangDB
    Admin -->|Change Password| PasswordMgmt
    PasswordMgmt -->|Update| UserDB

    style Auth fill:#87CEEB
    style BarangMgmt fill:#87CEEB
    style SupplierMgmt fill:#87CEEB
    style ReportMgmt fill:#90EE90
    style UserDB fill:#DDA0DD
    style BarangDB fill:#DDA0DD
```

---

## 📝 KETERANGAN SIMBOL

### Flowchart

- **Oval/Ellipse** = Start/End (Mulai/Selesai)
- **Rectangle** = Process (Proses)
- **Diamond** = Decision (Keputusan/Kondisi)
- **Parallelogram** = Input/Output
- **Arrow** = Flow direction

### DFD

- **Lingkaran/Circle** = Process (Proses)
- **Persegi** = External Entity (Aktor)
- **Jajar Genjang** = Database/Storage
- **Panah** = Data Flow
- **Garis Ganda** = Master File

### Kode Warna

- 🟢 Green (#90EE90) = Success/Start/Data Positive
- 🔵 Blue (#87CEEB) = Process/System
- 🟡 Yellow (#FFE4B5) = Input/Decision
- 🟣 Purple (#DDA0DD) = Database
- 🔴 Red (#FF6B6B) = Error/Deduction
- 🟠 Orange (#FFD700) = External/Reference

---

## 🎯 KESIMPULAN

Sistem Informasi Inventaris memiliki **8 proses bisnis utama**:

1. **Authentication** - Keamanan akses
2. **Barang Management** - CRUD produk
3. **Supplier Management** - Data supplier
4. **Peminjaman** - Tracking peminjaman + auto-stock
5. **Barang Masuk** - Receiving + stock in
6. **Barang Keluar** - Disbursement + stock out
7. **Laporan** - Analytics & reporting
8. **Password Management** - Account security

Setiap proses dilengkapi dengan:
✅ **Flowchart** - Visualisasi alur logika
✅ **DFD Level 1** - Diagram data flow umum
✅ **DFD Level 2** - Diagram rinci dengan entities

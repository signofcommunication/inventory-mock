# 📊 FLOWCHART DAN DFD INDIVIDUAL - PROSES BISNIS

## 🎯 PROSES 1: LOGIN & AUTHENTICATION

### ✅ Flowchart Detil - Login Process

```mermaid
flowchart TD
    A["🟢 START: Aplikasi Dibuka"] --> B["📝 User Input Username & Password<br/>di Login Form"]
    B --> C{"❓ Input Valid?<br/>Tidak kosong?"}
    C -->|Tidak| D["🔴 Error: Input tidak boleh kosong<br/>Show Error Message"]
    D --> B
    C -->|Ya| E{"❓ Password<br/>Benar?"}
    E -->|Tidak| F["🔴 Error: Username/Password salah<br/>Clear Form"]
    F --> B
    E -->|Ya| G["🟢 Validasi Berhasil"]
    G --> H["📋 Create User Session<br/>Store Current User"]
    H --> I["💾 Simpan ke LocalStorage<br/>currentUser Object"]
    I --> J["🟢 Set Header User Name<br/>Update UI"]
    J --> K["📊 Load Dashboard Module<br/>Render Page"]
    K --> L["✅ END: Dashboard Ditampilkan"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style L fill:#FFB6C6,stroke:#333,stroke-width:2px
    style E fill:#FFE4B5,stroke:#333,stroke-width:2px
    style C fill:#FFE4B5,stroke:#333,stroke-width:2px
    style H fill:#87CEEB,stroke:#333,stroke-width:2px
```

### 🔄 DFD Level 2 - Login Process

```mermaid
graph LR
    subgraph Input["📥 INPUT"]
        A["👤 User Input<br/>Username/Password"]
    end

    subgraph Validation["✔️ VALIDATION"]
        B["Check Empty?"]
        C["Validate Format"]
    end

    subgraph Auth["🔐 AUTHENTICATION"]
        D["Query User DB"]
        E["Compare Password"]
        F{"Match?"}
    end

    subgraph Session["📋 SESSION MGT"]
        G["Create Session"]
        H["Store CurrentUser"]
        I["Save to LocalStorage"]
    end

    subgraph Output["📤 OUTPUT"]
        J["Load Dashboard"]
        K["Show Success"]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F -->|Yes| G
    F -->|No| C
    G --> H
    H --> I
    I --> J
    J --> K

    style Input fill:#FFE4B5,stroke:#333,stroke-width:2px
    style Validation fill:#FFD700,stroke:#333,stroke-width:2px
    style Auth fill:#87CEEB,stroke:#333,stroke-width:2px
    style Session fill:#98FB98,stroke:#333,stroke-width:2px
    style Output fill:#90EE90,stroke:#333,stroke-width:2px
```

---

## 📦 PROSES 2: MANAJEMEN DATA BARANG - OPERASI CREATE

### ✅ Flowchart Detil - Tambah Barang

```mermaid
flowchart TD
    A["🟢 START: User Klik Tombol Tambah"] --> B["📝 Buka Modal Form Input Barang"]
    B --> C["📝 User Input:<br/>- Nama Barang<br/>- Kategori<br/>- Qty/Stok<br/>- Lokasi"]
    C --> D{"❓ Validasi Data"}
    D -->|Format Salah| E["🔴 Error Message:<br/>Invalid Format"]
    E --> C
    D -->|Duplicate| F["🔴 Error Message:<br/>Barang Sudah Ada"]
    F --> C
    D -->|Valid| G["✅ Semua Validasi Passed"]
    G --> H["🆔 Generate ID Unik<br/>Barang"]
    H --> I["💾 Simpan ke Barang DB:<br/>ID, Nama, Qty, Kategori, Lokasi"]
    I --> J["⚡ Update Cache/State"]
    J --> K["📊 Re-render Table<br/>Tampilkan Barang Baru"]
    K --> L["📝 Log Activity:<br/>User added Barang"]
    L --> M["✅ Show Success Toast<br/>Barang Berhasil Ditambahkan"]
    M --> N["🔄 Clear Form & Close Modal"]
    N --> O["✅ END"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style O fill:#FFB6C6,stroke:#333,stroke-width:2px
    style D fill:#FFE4B5,stroke:#333,stroke-width:2px
    style I fill:#87CEEB,stroke:#333,stroke-width:2px
```

### 🔄 DFD Level 2 - CRUD Barang

```mermaid
graph TB
    subgraph User["👤 USER"]
        A["Admin/Staff"]
    end

    subgraph UI["🖥️ UI LAYER"]
        B["Form Input Modal"]
        C["Validation Layer"]
        D["Data Bind"]
    end

    subgraph Service["⚙️ SERVICE LAYER"]
        E["BarangService"]
        F["StockManager"]
        G["IdGenerator"]
    end

    subgraph Data["💾 DATA LAYER"]
        H["Barang DB<br/>LocalStorage"]
        I["Stock DB"]
        J["Activity Log"]
    end

    subgraph Output["📤 OUTPUT"]
        K["Table Render"]
        L["Toast Notification"]
    end

    A -->|Input Data| B
    B -->|Form Data| C
    C -->|Valid Data| D
    D -->|Data| E
    E -->|Generate ID| G
    G -->|ID| E
    E -->|Stock Update| F
    F -->|Update| I
    E -->|Save| H
    E -->|Log| J
    H -->|Read| K
    J -->|Show| L
    K --> A
    L --> A

    style User fill:#FFE4B5
    style B fill:#87CEEB
    style E fill:#87CEEB
    style H fill:#DDA0DD
    style K fill:#90EE90
```

---

## 🤝 PROSES 3: PEMINJAMAN BARANG - OPERASI COMPLETE

### ✅ Flowchart Detil - Peminjaman Barang

```mermaid
flowchart TD
    A["🟢 START: User Buat Peminjaman"] --> B["📝 Input Form:<br/>- Barang (Dropdown)<br/>- Qty<br/>- Peminjam (Nama/ID)"]
    B --> C["📅 Sistem Set Tgl Peminjaman<br/>= Hari Ini"]
    C --> D{"❓ Validasi Input"}
    D -->|Invalid| E["🔴 Error: Invalid Input"]
    E --> B
    D -->|Valid| F["🔍 Ambil Stock Barang<br/>dari DB"]
    F --> G{"❓ Stock >= Qty?"}
    G -->|Tidak| H["🔴 Error: Stock tidak cukup!"]
    H --> B
    G -->|Ya| I["✅ Stock Cukup"]
    I --> J["🔴 UPDATE: Kurangi Stock Barang<br/>Barang.Qty -= Peminjaman.Qty<br/>Status: 🔴 Berkurang"]
    J --> K["💾 Simpan Peminjaman:<br/>ID, Barang, Peminjam, Qty, Tgl, Status=Dipinjam"]
    K --> L["📝 Log Activity:<br/>Peminjaman Created"]
    L --> M["📊 Refresh Peminjaman List<br/>Update Stock Display"]
    M --> N["✅ Show Success Toast"]
    N --> O["END: Close Modal"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style O fill:#FFB6C6,stroke:#333,stroke-width:2px
    style G fill:#FFE4B5,stroke:#333,stroke-width:2px
    style J fill:#FF6B6B,stroke:#333,stroke-width:2px
```

### 🔄 DFD Level 2 - Peminjaman Complete Flow

```mermaid
graph LR
    subgraph Input["📥 INPUT"]
        A["Peminjam Input:<br/>Barang, Qty"]
    end

    subgraph Validate["✔️ VALIDATE"]
        B["Check Input"]
        C["Check Stock"]
    end

    subgraph Process["⚙️ PROCESS"]
        D["Deduct Stock"]
        E["Create Record"]
        F["Generate ID"]
    end

    subgraph DB["💾 DATABASE"]
        G["Barang DB<br/>-Qty"]
        H["Peminjaman DB<br/>+Record"]
        I["Activity Log"]
    end

    subgraph Display["📤 DISPLAY"]
        J["Update Table"]
        K["Show Toast"]
        L["Refresh Stock"]
    end

    A --> B
    B --> C
    C -->|OK| D
    C -->|Error| B
    D --> F
    F --> E
    E --> G
    E --> H
    E --> I
    G --> J
    H --> J
    J --> K
    G --> L

    style C fill:#FFE4B5
    style D fill:#FF6B6B
    style E fill:#87CEEB
    style G fill:#DDA0DD
    style J fill:#90EE90
```

---

## ⬇️ PROSES 4: BARANG MASUK

### ✅ Flowchart Detil - Input Barang Masuk

```mermaid
flowchart TD
    A["🟢 START: User Input Barang Masuk"] --> B["📝 Form Input:<br/>- Pilih/Buat Barang<br/>- Qty<br/>- Supplier<br/>- Tanggal"]
    B --> C{"❓ Barang Sudah<br/>Ada di DB?"}
    C -->|Tidak| D["🆕 Create Barang Baru<br/>dengan Qty=0"]
    C -->|Ya| E["Barang Ditemukan"]
    D --> F["Set Initial Stock: 0"]
    F --> E
    E --> G{"❓ Validasi<br/>Data?"}
    G -->|Invalid| H["🔴 Error"]
    H --> B
    G -->|Valid| I["✅ Data Valid"]
    I --> J["🟢 UPDATE: Tambah Stock<br/>Barang.Qty += Barang Masuk.Qty<br/>Status: 🟢 Bertambah"]
    J --> K["💾 Simpan Record Masuk:<br/>ID, Barang, Qty, Supplier, Tgl"]
    K --> L["📝 Log Activity:<br/>Barang Masuk Created"]
    L --> M["📊 Update Dashboard<br/>Update Stock Display"]
    M --> N["✅ Show Success"]
    N --> O["END"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style O fill:#FFB6C6,stroke:#333,stroke-width:2px
    style J fill:#90EE90,stroke:#333,stroke-width:2px
    style D fill:#87CEEB,stroke:#333,stroke-width:2px
```

---

## ⬆️ PROSES 5: BARANG KELUAR

### ✅ Flowchart Detil - Input Barang Keluar

```mermaid
flowchart TD
    A["🟢 START: User Input Barang Keluar"] --> B["📝 Form Input:<br/>- Barang (Dropdown)<br/>- Qty<br/>- Keterangan<br/>- Tanggal"]
    B --> C{"❓ Validasi<br/>Input?"}
    C -->|Invalid| D["🔴 Error"]
    D --> B
    C -->|Valid| E["🔍 Cek Stock Barang"]
    E --> F{"❓ Stock >=<br/>Qty Keluar?"}
    F -->|Tidak| G["🔴 Error: Stock tidak cukup!"]
    G --> B
    F -->|Ya| H["✅ Stock Cukup"]
    H --> I["🔴 UPDATE: Kurangi Stock<br/>Barang.Qty -= Barang Keluar.Qty<br/>Status: 🔴 Berkurang"]
    I --> J["💾 Simpan Record Keluar:<br/>ID, Barang, Qty, Keterangan, Tgl"]
    J --> K["📝 Log Activity:<br/>Barang Keluar Created"]
    K --> L["📊 Update Dashboard"]
    L --> M["✅ Show Success"]
    M --> N["END"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style N fill:#FFB6C6,stroke:#333,stroke-width:2px
    style F fill:#FFE4B5,stroke:#333,stroke-width:2px
    style I fill:#FF6B6B,stroke:#333,stroke-width:2px
```

---

## 📊 PROSES 6: LAPORAN

### ✅ Flowchart Detil - Generate Laporan

```mermaid
flowchart TD
    A["🟢 START: User Klik Menu Laporan"] --> B{"❓ Pilih Jenis<br/>Laporan"}
    B -->|Barang Masuk| C["📅 Input Tanggal Mulai & Selesai"]
    B -->|Barang Keluar| D["📅 Input Tanggal Mulai & Selesai"]
    B -->|Peminjaman| E["📅 Input Tanggal + Filter Status"]
    B -->|Stok| F["Gunakan Data Terkini"]

    C --> G["🔍 Query Barang Masuk DB<br/>WHERE Tgl BETWEEN start AND end"]
    D --> H["🔍 Query Barang Keluar DB<br/>WHERE Tgl BETWEEN start AND end"]
    E --> I["🔍 Query Peminjaman DB<br/>WITH Filter Status"]
    F --> J["🔍 Query Barang DB<br/>SELECT ALL with Current Qty"]

    G --> K["📊 Aggregate Data:<br/>Sum Qty, Group by Supplier"]
    H --> L["📊 Aggregate Data:<br/>Sum Qty, Group by Date"]
    I --> M["📊 Aggregate Data:<br/>Count by Status"]
    J --> N["📊 Format Data<br/>Sort by Name"]

    K --> O["📋 Generate Report HTML<br/>Create Table"]
    L --> O
    M --> O
    N --> O

    O --> P{"❓ Export<br/>PDF?"}
    P -->|Tidak| Q["📊 Tampilkan di Layar"]
    P -->|Ya| R["📄 Generate PDF Format"]
    R --> S["⬇️ Trigger Download"]

    Q --> T["✅ Show Report"]
    S --> T
    T --> U["END"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style U fill:#FFB6C6,stroke:#333,stroke-width:2px
    style B fill:#FFE4B5,stroke:#333,stroke-width:2px
    style O fill:#87CEEB,stroke:#333,stroke-width:2px
```

---

## 🔐 PROSES 7: GANTI PASSWORD

### ✅ Flowchart Detil - Change Password

```mermaid
flowchart TD
    A["🟢 START: User ke Ganti Password"] --> B["📝 Input:<br/>Password Lama"]
    B --> C{"❓ Input<br/>Kosong?"}
    C -->|Ya| D["🔴 Error: Tidak boleh kosong"]
    D --> B
    C -->|Tidak| E["🔍 Ambil Password dari DB<br/>Current User"]
    E --> F{"❓ Password<br/>Cocok?"}
    F -->|Tidak| G["🔴 Error: Password salah!"]
    G --> B
    F -->|Ya| H["✅ Password Valid"]
    H --> I["📝 Input Password Baru"]
    I --> J{"❓ Validate<br/>Password Baru?"}
    J -->|Pendek| K["🔴 Error: Min 6 karakter"]
    K --> I
    J -->|No Match| L["🔴 Error: Tidak ada spesial char"]
    L --> I
    J -->|Valid| M["📝 Konfirmasi Password"]
    M --> N{"❓ Cocok<br/>dengan Baru?"}
    N -->|Tidak| O["🔴 Error: Tidak cocok"]
    O --> M
    N -->|Ya| P["✅ Validasi Sempurna"]
    P --> Q["🔐 Hash/Encrypt Password"]
    Q --> R["💾 Update User DB<br/>SET password = encrypted"]
    R --> S["📝 Log Activity:<br/>Password Changed"]
    S --> T["✅ Show Success Toast"]
    T --> U["END"]

    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style U fill:#FFB6C6,stroke:#333,stroke-width:2px
    style F fill:#FFE4B5,stroke:#333,stroke-width:2px
    style Q fill:#87CEEB,stroke:#333,stroke-width:2px
```

---

## 📈 SISTEM OVERVIEW - Context Diagram

```mermaid
graph TB
    subgraph External["🔹 EXTERNAL ENTITIES"]
        EMP["👤 Admin/Staff"]
        SUP["🏢 Supplier"]
        MGR["📋 Manager"]
    end

    subgraph System["🖥️ SISTEM INVENTARIS"]
        direction TB
        AUTH["🔐 Authentication"]
        BARANG["📦 Barang Module"]
        SUPPLIER["🏢 Supplier Module"]
        PINJAM["🤝 Peminjaman"]
        MASUK["⬇️ Barang Masuk"]
        KELUAR["⬆️ Barang Keluar"]
        REPORT["📊 Laporan"]
        PWD["🔐 Password"]
    end

    subgraph Storage["💾 LOCAL STORAGE"]
        DB1["👤 User DB"]
        DB2["📦 Barang DB"]
        DB3["🏢 Supplier DB"]
        DB4["🤝 Peminjaman DB"]
        DB5["⬇️ Masuk DB"]
        DB6["⬆️ Keluar DB"]
        LOGS["📝 Activity Logs"]
    end

    EMP -->|Login| AUTH
    EMP -->|CRUD| BARANG
    EMP -->|Manage| SUPPLIER
    EMP -->|Create| PINJAM
    EMP -->|Input| MASUK
    EMP -->|Input| KELUAR
    EMP -->|Change| PWD

    SUP -->|Supply Info| SUPPLIER

    MGR -->|Request| REPORT

    AUTH -->|Verify| DB1
    BARANG -->|Query/Save| DB2
    SUPPLIER -->|Query/Save| DB3
    PINJAM -->|Query/Save| DB4
    MASUK -->|Query/Save| DB5
    KELUAR -->|Query/Save| DB6
    PINJAM -->|Update Stock| DB2
    MASUK -->|Update Stock| DB2
    KELUAR -->|Update Stock| DB2

    BARANG -.->|Log| LOGS
    PINJAM -.->|Log| LOGS
    MASUK -.->|Log| LOGS
    KELUAR -.->|Log| LOGS
    PWD -.->|Log| LOGS

    REPORT -->|Query| DB2
    REPORT -->|Query| DB5
    REPORT -->|Query| DB6
    REPORT -->|Query| DB4

    style External fill:#FFE4B5,stroke:#333,stroke-width:2px
    style System fill:#87CEEB,stroke:#333,stroke-width:2px
    style Storage fill:#DDA0DD,stroke:#333,stroke-width:2px
```

---

## 📋 DATA FLOW - Koordinasi Seluruh Proses

```mermaid
graph LR
    subgraph Input["📥 INPUT POINTS"]
        A["User Input<br/>Login"]
        B["User Input<br/>Barang"]
        C["User Input<br/>Peminjaman"]
        D["User Input<br/>Barang Masuk"]
        E["User Input<br/>Barang Keluar"]
    end

    subgraph Process["⚙️ PROCESSING"]
        F["Validasi"]
        G["Kalkulasi Stock"]
        H["Generate Report"]
    end

    subgraph Storage["💾 STORAGE"]
        I["LocalStorage"]
    end

    subgraph Output["📤 OUTPUT"]
        J["Dashboard"]
        K["Laporan"]
        L["Notifikasi"]
    end

    A --> F
    B --> F
    C --> G
    D --> G
    E --> G

    F -->|Valid| I
    G -->|Update| I

    I -->|Query| H
    H -->|Data| K

    I -->|Read| J
    I -->|Change| L

    style Input fill:#FFE4B5
    style Process fill:#FFD700
    style Storage fill:#DDA0DD
    style Output fill:#90EE90
```

---

## 🎯 SUMMARY - QUICK REFERENCE

| Proses           | Flowchart | Input           | Process     | Output    | DB Impact       |
| ---------------- | --------- | --------------- | ----------- | --------- | --------------- |
| 1. Login         | ✅        | Username/Pass   | Verify      | Dashboard | currentUser     |
| 2. Barang CRUD   | ✅        | Form            | Validate    | Table     | Barang DB       |
| 3. Supplier      | ✅        | Form            | Validate    | Cards     | Supplier DB     |
| 4. Peminjaman    | ✅        | Form + Stock    | Stock Check | Table     | -Stock, +Pinjam |
| 5. Barang Masuk  | ✅        | Form + Supplier | Stock Check | Table     | +Stock, +Masuk  |
| 6. Barang Keluar | ✅        | Form            | Stock Check | Table     | -Stock, +Keluar |
| 7. Laporan       | ✅        | Filter          | Query+Agg   | Report    | Read Only       |
| 8. Password      | ✅        | Old+New         | Verify+Hash | Toast     | User DB         |

---

## 💡 CATATAN PENTING

### Alur Stock Management:

```
BARANG MASUK: Barang.Qty ➕ Qty Masuk
PEMINJAMAN: Barang.Qty ➖ Qty Pinjam (Status: Dipinjam)
PENGEMBALIAN: Barang.Qty ➕ Qty Kembali (Status: Dikembalikan)
BARANG KELUAR: Barang.Qty ➖ Qty Keluar
```

### Validasi Utama:

- ✅ Input tidak boleh kosong
- ✅ Format data valid (email, phone, etc)
- ✅ Stock cukup untuk pinjam/keluar
- ✅ No duplicate entries
- ✅ Password strength check

### Audit Trail:

- 📝 Semua CRUD dilog di Activity Log
- 📅 Timestamp setiap action
- 👤 User info di setiap log
- 🔍 Dapat di-query untuk laporan

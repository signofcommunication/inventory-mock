# 📊 INDEX LENGKAP - FLOWCHART & DFD SISTEM INVENTARIS

## 🎯 Ringkasan Cepat

Sistem Informasi Inventaris memiliki **8 proses bisnis utama** dengan dokumentasi visual lengkap:

| No  | Proses                 | Flowchart | DFD L1 | DFD L2 | State | Sequence |
| --- | ---------------------- | --------- | ------ | ------ | ----- | -------- |
| 1   | Login & Authentication | ✅        | ✅     | ✅     | ✅    | ✅       |
| 2   | Barang Management      | ✅        | ✅     | ✅     | ✅    | ✅       |
| 3   | Supplier Management    | ✅        | ✅     | -      | -     | -        |
| 4   | Peminjaman Barang      | ✅        | ✅     | ✅     | ✅    | ✅       |
| 5   | Barang Masuk           | ✅        | ✅     | -      | ✅    | ✅       |
| 6   | Barang Keluar          | ✅        | ✅     | -      | ✅    | -        |
| 7   | Laporan                | ✅        | ✅     | -      | -     | ✅       |
| 8   | Ganti Password         | ✅        | ✅     | -      | ✅    | -        |

---

## 📁 STRUKTUR FILE DOKUMENTASI

### File 1: `FLOWCHART_DFD.md` ← **MULAI DARI SINI**

Berisi:

- ✅ Flowchart untuk 8 proses utama
- ✅ DFD Level 0 (Context Diagram)
- ✅ DFD Level 1 untuk setiap proses
- ✅ DFD Level 2 untuk proses kompleks
- ✅ Diagram overview sistem lengkap
- ✅ Keterangan simbol dan warna

**Ukuran**: ~8KB | **Diagrams**: 25+

### File 2: `FLOWCHART_DETAIL.md`

Berisi:

- ✅ Flowchart detil untuk 7 proses (lebih rinci dari File 1)
- ✅ DFD Level 2 dengan detail komponen
- ✅ Flow description step-by-step
- ✅ Error handling path
- ✅ Validation points

**Ukuran**: ~9KB | **Diagrams**: 20+

### File 3: `STATE_SEQUENCE_DIAGRAM.md`

Berisi:

- ✅ State diagram untuk 5 proses kompleks
- ✅ Sequence diagram untuk interaksi komponen
- ✅ Activity diagram session lengkap
- ✅ Security flow & data protection
- ✅ Interaction patterns

**Ukuran**: ~8KB | **Diagrams**: 15+

---

## 🗺️ PANDUAN NAVIGASI

### Untuk Pemula - Ingin Memahami Sistem:

```
1. Baca: README.md (overview umum)
2. Lihat: FLOWCHART_DFD.md → Context Diagram
3. Lihat: FLOWCHART_DFD.md → 8 Flowchart Utama
4. Baca: Penjelasan setiap diagram
```

### Untuk Business Analyst:

```
1. Baca: FLOWCHART_DETAIL.md
2. Lihat: Flowchart untuk setiap proses
3. Lihat: DFD Level 1 untuk data flow
4. Analisis: Decision points & error handling
```

### Untuk Programmer:

```
1. Lihat: FLOWCHART_DETAIL.md → DFD Level 2
2. Lihat: STATE_SEQUENCE_DIAGRAM.md → Sequence Diagram
3. Pelajari: Data flow antar komponen
4. Implementasi: Sesuai dengan flow yang didefinisikan
```

### Untuk Project Manager:

```
1. Lihat: FLOWCHART_DFD.md → Context Diagram
2. Lihat: Activity Diagram di STATE_SEQUENCE_DIAGRAM.md
3. Buat: Timeline berdasarkan flow complexity
4. Monitor: Progress sesuai dengan diagram
```

---

## 📊 DETAILED BREAKDOWN

### PROSES 1: LOGIN & AUTHENTICATION

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md + STATE_SEQUENCE_DIAGRAM.md

**Diagram Tersedia**:

- ✅ Flowchart (basic)
- ✅ Flowchart Detil (rinci step-by-step)
- ✅ DFD Level 1 (data flow umum)
- ✅ DFD Level 2 (komponen rinci)
- ✅ Sequence Diagram (interaksi komponen)

**Key Flow**:
Input → Validate → Query DB → Verify → Create Session → Save LocalStorage → Load Dashboard

**Error Handling**:

- ❌ Input kosong
- ❌ Password salah
- ❌ User tidak ditemukan

**Decision Points**: 2

- Valid input?
- Password cocok?

---

### PROSES 2: BARANG MANAGEMENT (CRUD)

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md

**Diagram Tersedia**:

- ✅ Flowchart (5 operasi: Read, Create, Update, Delete, Search)
- ✅ Flowchart Detil untuk Create
- ✅ DFD Level 1 (CRUD flow)
- ✅ DFD Level 2 (komponen detail)

**Key Flow**:
Input → Validate → Generate ID → Save DB → Update Cache → Render UI → Toast

**Data Operations**:

- 📖 Read: Query semua barang + tampil table
- ✏️ Create: Add barang baru with unique ID
- 📝 Update: Modify existing barang data
- 🗑️ Delete: Remove barang dari DB
- 🔍 Search: Filter by keyword

**Validation**:

- Format data valid
- Tidak ada duplicate
- ID unique
- Stock non-negative

---

### PROSES 3: SUPPLIER MANAGEMENT

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md

**Diagram Tersedia**:

- ✅ Flowchart (CRUD operations)
- ✅ DFD Level 1 (referensi check)

**Key Feature**: Check referensi (tidak bisa delete jika ada di barang masuk)

**Data Fields**: Nama, Alamat, Telepon, Email

---

### PROSES 4: PEMINJAMAN BARANG ⭐ KOMPLEKS

**File**: SEMUA FILE (paling kompleks dengan stock management)

**Diagram Tersedia**:

- ✅ Flowchart (Create, View, Return, Delete)
- ✅ Flowchart Detil (Create process detail)
- ✅ DFD Level 1 (stock check + save)
- ✅ DFD Level 2 (komponen detail: validator, stock check, service)
- ✅ State Diagram (dipinjam → dikembalikan → closed)
- ✅ Sequence Diagram (create pinjam)
- ✅ Sequence Diagram (return pinjam)

**Key Process**:

1. **Create Pinjam**:

   - Input Form
   - Validate Data
   - Query Stock
   - Check Stock >= Qty
   - Deduct Stock
   - Save Record
   - Log Activity
   - Update UI

2. **Return Item**:
   - Query Record
   - Check Status = 'Dipinjam'
   - Restore Stock
   - Update Status → 'Dikembalikan'
   - Log Activity
   - Update UI

**Stock Impact**:

- Create: Barang.Qty ➖ Qty_Pinjam
- Return: Barang.Qty ➕ Qty_Kembali

**Status**: Dipinjam → Dikembalikan

---

### PROSES 5: BARANG MASUK

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md + STATE_SEQUENCE_DIAGRAM.md

**Diagram Tersedia**:

- ✅ Flowchart (Input, Edit, Delete)
- ✅ Flowchart Detil (Step-by-step)
- ✅ DFD Level 1 (supplier check + stock add)
- ✅ Sequence Diagram (complete flow)

**Key Process**:

1. Input Barang, Qty, Supplier, Tanggal
2. Check Barang exists (buat baru jika tidak)
3. Validate data
4. **Add Stock**: Barang.Qty += Qty_Masuk 🟢
5. Save Masuk Record
6. Log Activity
7. Update Dashboard

**Stock Impact**:

- Barang.Qty ➕ Qty_Masuk

**State**: Barang status berubah dari Empty → InStock atau InStock → Higher Stock

---

### PROSES 6: BARANG KELUAR

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md + STATE_SEQUENCE_DIAGRAM.md

**Diagram Tersedia**:

- ✅ Flowchart (Input, Edit, Delete)
- ✅ Flowchart Detil (Step-by-step)
- ✅ DFD Level 1 (stock check + deduct)
- ✅ State Diagram (validation flow)

**Key Process**:

1. Input Barang, Qty, Keterangan, Tanggal
2. Validate data
3. Query stock level
4. Check Stock >= Qty ✅
5. **Deduct Stock**: Barang.Qty -= Qty_Keluar 🔴
6. Save Keluar Record
7. Log Activity
8. Update Dashboard

**Stock Impact**:

- Barang.Qty ➖ Qty_Keluar

**State**: Barang status berubah dari InStock → PartialOut atau PartialOut → Empty

---

### PROSES 7: LAPORAN

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md + STATE_SEQUENCE_DIAGRAM.md

**Diagram Tersedia**:

- ✅ Flowchart (4 jenis laporan)
- ✅ Flowchart Detil (Generate report detail)
- ✅ DFD Level 1 (multi-source query)
- ✅ Sequence Diagram (query + aggregate + render)

**Jenis Laporan**:

1. **Barang Masuk**: Filter by date range, group by supplier
2. **Barang Keluar**: Filter by date range, group by date
3. **Peminjaman**: Filter by status, show count
4. **Stok Barang**: Current inventory level, sorted by name

**Process**:

- User select report type
- Input filter (tanggal, status, etc)
- Query relevant DB(s)
- Aggregate data (sum, count, group)
- Format untuk display
- Option to export PDF

**Data Source**:

- Barang Masuk Report: Query masuk_db + barang_db
- Barang Keluar Report: Query keluar_db + barang_db
- Peminjaman Report: Query pinjam_db dengan status filter
- Stock Report: Query barang_db dengan current qty

---

### PROSES 8: GANTI PASSWORD

**File**: FLOWCHART_DFD.md + FLOWCHART_DETAIL.md + STATE_SEQUENCE_DIAGRAM.md

**Diagram Tersedia**:

- ✅ Flowchart (Complete flow)
- ✅ Flowchart Detil (Step-by-step validation)
- ✅ DFD Level 1 (user DB update)
- ✅ State Diagram (validation states)

**Key Process**:

1. Input password lama
2. Verify dengan DB
3. Input password baru (min 6 chars, has special char)
4. Validate format
5. Input konfirmasi
6. Match check
7. Hash/Encrypt password
8. Update DB
9. Log activity
10. Show success

**Validasi**:

- Password lama cocok
- Password baru min 6 karakter
- Password baru has special character
- Konfirmasi cocok dengan baru

---

## 🎨 DIAGRAM LEGEND

### Flowchart Shapes

```
┌─────────┐
│  Start  │ = Mulai (Green Oval)
└─────────┘

┌─────────┐
│ Process │ = Proses (Blue Rectangle)
└─────────┘

    ◇
   ╱ ╲
  ╱   ╲  = Decision (Yellow Diamond)
 ╱     ╲

⟦_______⟧
│ Input  │ = Input/Output (Parallelogram)
⟦_______⟧
```

### DFD Symbols

```
◯ = Process (rounded circle)

□ = External Entity (rectangle)

≡ = Data Store/Database (double line)

→ = Data Flow (arrow)
```

### Color Coding

```
🟢 Green    = Success, Start, Positive Action
🔵 Blue     = Process, System Operation
🟡 Yellow   = Decision, Validation, Input
🟣 Purple   = Database, Storage
🔴 Red      = Error, Deduction, Warning
🟠 Orange   = External, Reference
```

---

## 🔄 CROSS-REFERENCE MATRIX

| Diagram Type     | File 1 | File 2 | File 3 |
| ---------------- | ------ | ------ | ------ |
| Flowchart Basic  | ✅     | ✅     | -      |
| Flowchart Detail | -      | ✅     | -      |
| DFD Level 0      | ✅     | -      | -      |
| DFD Level 1      | ✅     | ✅     | -      |
| DFD Level 2      | ✅     | ✅     | -      |
| State Diagram    | -      | -      | ✅     |
| Sequence Diagram | -      | -      | ✅     |
| Activity Diagram | -      | -      | ✅     |
| Security Flow    | -      | -      | ✅     |

---

## 🚀 USAGE GUIDE

### Untuk Create/Read/Update/Delete Operations

**Proses**: Barang, Supplier, Peminjaman (standard flow)

```
1. User opens modal/form
2. Input data
3. Click submit
4. Validate input (format, length, etc)
5. Validate business rules (no duplicate, etc)
6. Save to DB
7. Update UI (table refresh)
8. Show success toast
9. Log activity
```

### Untuk Stock-Impacting Operations

**Proses**: Peminjaman, Barang Masuk, Barang Keluar

```
1. User input dengan qty
2. Validate input
3. Query current stock
4. Check stock availability
5. Calculate new stock (+ atau -)
6. Apply stock change to DB
7. Save transaction record
8. Log activity
9. Update UI & dashboard
```

### Untuk Reporting Operations

**Proses**: Laporan

```
1. User select report type
2. Input filter criteria
3. Query relevant table(s)
4. Aggregate/process data
5. Format untuk display
6. Render table/chart
7. Show options (print, export)
8. Generate output
```

---

## 📈 COMPLEXITY RANKING

| Proses         | Complexity  | Reason                        | Diagrams |
| -------------- | ----------- | ----------------------------- | -------- |
| Login          | 🟢 Low      | Simple validation             | 3        |
| Barang CRUD    | 🟡 Medium   | Standard CRUD                 | 4        |
| Supplier       | 🟡 Medium   | Referensi check               | 2        |
| **Peminjaman** | **🔴 High** | **Stock + Status + Rollback** | **7**    |
| Barang Masuk   | 🟡 Medium   | Stock update + create         | 4        |
| Barang Keluar  | 🟡 Medium   | Stock check + deduct          | 4        |
| Laporan        | 🟡 Medium   | Multi-source query            | 4        |
| Password       | 🟡 Medium   | Multi-step validation         | 4        |

---

## ✅ CHECKLIST - SEBELUM IMPLEMENTASI

- [ ] Baca semua 3 file dokumentasi
- [ ] Pahami flowchart setiap proses
- [ ] Pahami DFD untuk data movement
- [ ] Pahami state diagram untuk state transitions
- [ ] Pahami sequence diagram untuk component interaction
- [ ] Identifikasi semua validation points
- [ ] Identifikasi semua error handling
- [ ] Plan testing untuk setiap decision point
- [ ] Plan logging untuk audit trail
- [ ] Review dengan stakeholder

---

## 💾 FILES OVERVIEW

```
📁 Project Root
│
├─ FLOWCHART_DFD.md (File 1)
│  └─ 8 Proses + Context + Overview
│
├─ FLOWCHART_DETAIL.md (File 2)
│  └─ Detailed flow per process
│
├─ STATE_SEQUENCE_DIAGRAM.md (File 3)
│  └─ State + Sequence + Activity
│
└─ INDEX_FLOWCHART_DFD.md (This File)
   └─ Navigation & Summary
```

---

## 🎯 NEXT STEPS

1. **Buka File 1**: FLOWCHART_DFD.md

   - Pahami context diagram
   - Review 8 flowchart utama
   - Lihat DFD level 1 setiap proses

2. **Buka File 2**: FLOWCHART_DETAIL.md

   - Deep dive ke setiap proses
   - Lihat DFD level 2
   - Pahami komponen detail

3. **Buka File 3**: STATE_SEQUENCE_DIAGRAM.md

   - Lihat state transitions
   - Pahami sequence interaction
   - Review security flow

4. **Implementasi**:
   - Ikuti flowchart sebagai guideline
   - Implementasi validation sesuai DFD
   - Test sesuai dengan diagram
   - Document sesuai dengan flow

---

**Total Diagrams**: 60+
**Total Proses**: 8
**Complexity Level**: Medium
**Documentation**: Comprehensive
**Ready to Use**: ✅ YES

Silakan mulai dari **FLOWCHART_DFD.md** untuk overview lengkap! 🚀

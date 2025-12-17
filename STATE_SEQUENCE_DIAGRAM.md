# 🎭 STATE DIAGRAM & SEQUENCE DIAGRAM - PROSES BISNIS KOMPLEKS

## 🎭 STATE DIAGRAM - Peminjaman Barang Lifecycle

```mermaid
stateDiagram-v2
    [*] --> InputForm: User Click 'Buat Pinjam'

    InputForm --> Validation: Submit Form
    Validation --> StockCheck: Data Valid ✅
    Validation --> InputForm: Data Invalid ❌

    StockCheck --> StockOK: Stock >= Qty ✅
    StockCheck --> InputForm: Stock < Qty ❌

    StockOK --> Dipinjam: Barang Dikurangi Stock

    Dipinjam --> Dipinjam: Borrower menggunakan barang
    Dipinjam --> Dikembalikan: User Click 'Return'
    Dipinjam --> Cancelled: Admin Cancel Pinjam

    Dikembalikan --> StockRestored: Stock Dikembalikan
    StockRestored --> Closed: Complete

    Cancelled --> StockRestored: Stock Restored

    [*] --> [*]: Success

    style InputForm fill:#FFE4B5
    style Validation fill:#FFD700
    style StockCheck fill:#FFE4B5
    style Dipinjam fill:#87CEEB
    style Dikembalikan fill:#90EE90
    style Closed fill:#FFB6C6
```

---

## 📊 SEQUENCE DIAGRAM - Proses Peminjaman Complete

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Form
    participant Service as ⚙️ Service
    participant Stock as 📦 Stock DB
    participant Pinjam as 🤝 Pinjam DB
    participant Log as 📝 Logs
    participant UI as 📊 UI

    User->>Form: Klik 'Buat Peminjaman'
    Form->>Form: Show Modal

    User->>Form: Input Barang, Qty, Peminjam
    User->>Form: Click Submit

    Form->>Service: Validate Data
    Service->>Service: Check Format

    Service->>Stock: Query Stock Level
    Stock-->>Service: Current Qty

    alt Stock Cukup
        Service->>Stock: UPDATE Qty -= Peminjaman.Qty
        Stock-->>Service: OK

        Service->>Pinjam: INSERT Peminjaman
        Pinjam-->>Service: Record Created

        Service->>Log: Log Activity
        Log-->>Service: Logged

        Service->>UI: Render Success
        UI-->>User: ✅ Toast: Berhasil
        UI-->>User: Refresh Table
    else Stock Tidak Cukup
        Service-->>Form: Error: Stock Tidak Cukup
        Form-->>User: 🔴 Show Error Message
    end

    Note over User,UI: Peminjaman Status = 'Dipinjam'
```

---

## 🔄 SEQUENCE DIAGRAM - Proses Pengembalian Barang

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant UI as 📊 UI
    participant Service as ⚙️ Service
    participant Pinjam as 🤝 Pinjam DB
    participant Stock as 📦 Stock DB
    participant Log as 📝 Logs

    User->>UI: Click 'Return' Button

    UI->>Service: Get Peminjaman Record
    Service->>Pinjam: Query by ID
    Pinjam-->>Service: Record

    Service->>Service: Validation

    alt Status = 'Dipinjam'
        Service->>Stock: UPDATE Qty += Pinjam.Qty
        Stock-->>Service: Updated

        Service->>Pinjam: UPDATE Status = 'Dikembalikan'
        Pinjam-->>Service: Updated

        Service->>Log: Log Activity

        Service->>UI: Success Response
        UI-->>User: ✅ Toast
        UI-->>User: Refresh Table

        Note over UI: Stock Display Updated ✅
    else Status != 'Dipinjam'
        Service-->>UI: Error
        UI-->>User: 🔴 Error Message
    end
```

---

## 🔄 SEQUENCE DIAGRAM - Proses Barang Masuk + Stock Update

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Form
    participant Service as ⚙️ Service
    participant Barang as 📦 Barang DB
    participant Masuk as 💾 Masuk DB
    participant Stock as 📊 Stock Mgr
    participant Log as 📝 Logs
    participant Dashboard as 📊 Dashboard

    User->>Form: Input Barang, Qty, Supplier
    User->>Form: Submit

    Form->>Service: Validate Input

    Service->>Barang: Query Barang
    Barang-->>Service: Barang Data

    alt Barang Exists
        Service->>Stock: Get Current Stock
        Stock-->>Service: Current Qty
    else Barang Not Found
        Service->>Barang: CREATE New Barang
        Barang-->>Service: Created with Qty=0
    end

    Service->>Stock: Update Stock (Add Qty)
    Stock->>Barang: UPDATE barang.qty += input.qty
    Barang-->>Stock: Updated

    Service->>Masuk: INSERT Barang Masuk Record
    Masuk-->>Service: Created

    Service->>Log: Log Activity 'Barang Masuk'
    Log-->>Service: Logged

    Service->>Dashboard: Signal Update
    Dashboard->>Barang: Query All Barang
    Barang-->>Dashboard: Updated Data
    Dashboard->>Dashboard: Render Table

    Service-->>Form: Success Response
    Form-->>User: ✅ Toast Notification
    Form-->>User: Refresh List & Clear Form
```

---

## 🔄 SEQUENCE DIAGRAM - Proses Laporan Generation

```mermaid
sequenceDiagram
    participant User as 👤 Manager
    participant UI as 📊 Laporan UI
    participant Filter as 🔍 Filter Service
    participant Query as 🔎 Query Service
    participant Masuk as ⬇️ Masuk DB
    participant Keluar as ⬆️ Keluar DB
    participant Pinjam as 🤝 Pinjam DB
    participant Agg as 📊 Aggregator
    participant Report as 📄 Report Generator
    participant User2 as 👤 User Display

    User->>UI: Select Report Type
    User->>UI: Input Filter (Tanggal)
    User->>UI: Click Generate

    UI->>Filter: Prepare Filter
    Filter-->>UI: Filter Object

    alt Barang Masuk Report
        UI->>Query: Query Masuk
        Query->>Masuk: SELECT WHERE date BETWEEN
        Masuk-->>Query: Records
    else Barang Keluar Report
        UI->>Query: Query Keluar
        Query->>Keluar: SELECT WHERE date BETWEEN
        Keluar-->>Query: Records
    else Peminjaman Report
        UI->>Query: Query Pinjam
        Query->>Pinjam: SELECT WHERE status=X
        Pinjam-->>Query: Records
    end

    Query-->>UI: Raw Data
    UI->>Agg: Aggregate Data
    Agg->>Agg: Group By, Sum, Count
    Agg-->>UI: Aggregated Result

    UI->>Report: Generate Report
    Report->>Report: Format HTML/Table
    Report-->>UI: Report HTML

    UI->>Report: User Request PDF?
    alt Export to PDF
        Report->>Report: Convert to PDF
        Report-->>UI: PDF Blob
        UI-->>User2: Download PDF
    else Display HTML
        UI-->>User2: Show Report in Modal
    end
```

---

## 📋 SEQUENCE DIAGRAM - Authentication & Session Management

```mermaid
sequenceDiagram
    participant Browser as 🌐 Browser
    participant UI as 📝 Login UI
    participant Service as 🔐 Auth Service
    participant UserDB as 👤 User DB
    participant Session as 📋 Session Mgr
    participant Storage as 💾 LocalStorage
    participant App as 🖥️ Main App

    Browser->>UI: Open index.html
    UI->>Service: Check Logged In?
    Service->>Storage: Query currentUser

    alt User Already Logged In
        Storage-->>Service: User Object
        Service->>App: Load Dashboard
        App-->>Browser: Render Dashboard
    else Not Logged In
        Service-->>UI: Show Login Modal

        Browser->>UI: Enter Username & Password
        Browser->>UI: Click Login

        UI->>Service: Submit Credentials
        Service->>Service: Validate Input

        Service->>UserDB: Query User by Username
        UserDB-->>Service: User Record

        Service->>Service: Compare Password

        alt Password Match
            Service->>Session: Create Session
            Session->>Storage: Save currentUser
            Storage-->>Session: Saved

            Session->>App: Load Dashboard
            App->>UI: Hide Modal
            App-->>Browser: Render Dashboard

            Note over Browser,Storage: User is Now Logged In ✅

        else Password Wrong
            Service-->>UI: Error Message
            UI-->>Browser: Show Error Toast
            UI-->>Browser: Clear Form
        end
    end

    Browser->>App: User Click Logout
    App->>Session: Destroy Session
    Session->>Storage: Clear currentUser
    App->>UI: Show Login Modal
```

---

## 🔄 STATE DIAGRAM - Barang Stock Transitions

```mermaid
stateDiagram-v2
    [*] --> Created: Create Barang<br/>Stock = 0

    Created --> InStock: Barang Masuk ⬇️<br/>Stock > 0
    Created --> Deleted: Delete (Empty Stock)

    InStock --> InStock: Add Stock via<br/>Barang Masuk ⬇️

    InStock --> PartialOut: Pinjam/Keluar ⬆️<br/>Stock Decreases
    InStock --> Empty: Last Item Out
    InStock --> Deleted: Admin Delete

    PartialOut --> PartialOut: More Operations
    PartialOut --> InStock: Return/Masuk
    PartialOut --> Empty: Last Item Out

    Empty --> InStock: Barang Masuk Again
    Empty --> Deleted: Admin Delete

    Deleted --> [*]

    style Created fill:#FFE4B5
    style InStock fill:#90EE90
    style PartialOut fill:#FFD700
    style Empty fill:#FF6B6B
    style Deleted fill:#FFB6C6
```

---

## 🔄 STATE DIAGRAM - Barang Keluar Validation Flow

```mermaid
stateDiagram-v2
    [*] --> UserInput: Start Process

    UserInput --> CheckInput: Submit
    CheckInput --> InputOK: Valid Input ✅
    CheckInput --> UserInput: Invalid ❌

    InputOK --> QueryStock: Get Current Stock
    QueryStock --> StockLevel: Stock Retrieved

    StockLevel --> ValidateQty{Qty Keluar<br/><= Stock?}

    ValidateQty -->|Yes| DeductStock: ✅ Deduct Stock
    ValidateQty -->|No| ErrorMsg: ❌ Show Error
    ErrorMsg --> UserInput

    DeductStock --> SaveRecord: Save Keluar Record
    SaveRecord --> UpdateUI: Update UI
    UpdateUI --> LogActivity: Log Activity
    LogActivity --> Success: ✅ Complete
    Success --> [*]

    style UserInput fill:#FFE4B5
    style QueryStock fill:#FFD700
    style ValidateQty fill:#FFE4B5
    style DeductStock fill:#FF6B6B
    style Success fill:#90EE90
```

---

## 🔄 STATE DIAGRAM - Password Change Process

```mermaid
stateDiagram-v2
    [*] --> InputOld: User Opens Module

    InputOld --> ValidateOld: Enter Old Password
    ValidateOld --> OldOK{Valid?}

    OldOK -->|Yes| InputNew: ✅ Proceed
    OldOK -->|No| InputOld: ❌ Retry

    InputNew --> ValidateNew: Enter New Password
    ValidateNew --> NewOK{Valid?<br/>Min 6 chars?}

    NewOK -->|No| InputNew: ❌ Retry
    NewOK -->|Yes| InputConfirm: ✅ Proceed

    InputConfirm --> ValidateMatch{Match<br/>New?}

    ValidateMatch -->|No| InputConfirm: ❌ Retry
    ValidateMatch -->|Yes| Encrypt: ✅ Proceed

    Encrypt --> Save: 🔐 Hash & Save
    Save --> LogChange: Log Activity
    LogChange --> ShowSuccess: ✅ Success Toast
    ShowSuccess --> [*]

    style InputOld fill:#FFE4B5
    style ValidateOld fill:#FFD700
    style Encrypt fill:#87CEEB
    style ShowSuccess fill:#90EE90
```

---

## 🎯 SUMMARY - INTERACTION PATTERNS

### Pattern 1: Simple CRUD (Create)

```
User Input → Validate → Save DB → Refresh UI → Toast
```

### Pattern 2: Stock-Dependent (Pinjam/Keluar)

```
User Input → Validate → Check Stock → Deduct/Add Stock → Save Record → Refresh UI → Toast
```

### Pattern 3: Complex (Laporan)

```
User Filter → Query DB → Aggregate Data → Format → Render/Export → User
```

### Pattern 4: Multi-Step (Password)

```
Old Pass Verify → New Pass Validate → Confirm Match → Encrypt → Save → Log → Toast
```

---

## 🔐 SECURITY FLOW - Data Protection

```mermaid
graph LR
    Input["📝 User Input"] --> Validate["✔️ Validate<br/>- Type Check<br/>- Length Check<br/>- Format Check"]

    Validate --> Sanitize["🧹 Sanitize<br/>- Trim<br/>- Remove Special"]

    Sanitize --> Process["⚙️ Process<br/>- Calculate<br/>- Transform"]

    Process --> Encrypt["🔐 Encrypt<br/>- Passwords Only<br/>- Hash Function"]

    Encrypt --> Store["💾 Store<br/>- LocalStorage<br/>- JSON Format"]

    Store --> Retrieve["🔍 Retrieve<br/>- Deserialize<br/>- Type Cast"]

    Retrieve --> Display["📊 Display<br/>- UI Render<br/>- No Exposure"]

    style Input fill:#FFE4B5
    style Validate fill:#FFD700
    style Sanitize fill:#FFD700
    style Encrypt fill:#87CEEB
    style Store fill:#DDA0DD
    style Display fill:#90EE90
```

---

## 📊 ACTIVITY DIAGRAM - Complete User Session

```mermaid
graph TD
    A["👤 User Opens App"] --> B["🔐 Authentication Check"]

    B --> C{Logged In?}
    C -->|No| D["📝 Show Login"]
    C -->|Yes| E["📊 Load Dashboard"]

    D --> F["🔑 Enter Credentials"]
    F --> G["✔️ Verify"]
    G --> H{Valid?}
    H -->|No| D
    H -->|Yes| E

    E --> I{Choose Module}

    I -->|Barang| J["📦 Barang CRUD"]
    I -->|Supplier| K["🏢 Supplier CRUD"]
    I -->|Peminjaman| L["🤝 Pinjam Module"]
    I -->|Masuk| M["⬇️ Input Masuk"]
    I -->|Keluar| N["⬆️ Input Keluar"]
    I -->|Laporan| O["📊 Generate Report"]
    I -->|Password| P["🔐 Change Pass"]

    J --> Q["💾 Data Saved"]
    K --> Q
    L --> Q
    M --> Q
    N --> Q
    O --> R["📄 Report Generated"]
    P --> Q

    Q --> S["📝 Logged"]
    R --> S

    S --> T{Continue?}
    T -->|Yes| I
    T -->|No| U["🚪 Logout"]

    U --> D

    style E fill:#90EE90
    style I fill:#FFE4B5
    style Q fill:#87CEEB
    style U fill:#FFB6C6
```

---

## 💡 KEY POINTS

### State Transitions:

- ✅ Setiap operasi punya state awal & akhir yang jelas
- ✅ Error handling di setiap decision point
- ✅ User feedback di setiap state change

### Sequence Flow:

- ✅ Synchronous operations untuk data consistency
- ✅ Validation sebelum DB operation
- ✅ Logging setiap aktivitas penting
- ✅ UI update setelah DB success

### Stock Management:

- ✅ Check stock sebelum deduction
- ✅ Atomic update (tidak partial)
- ✅ Rollback jika ada error
- ✅ Real-time display update

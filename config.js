// config.js - Application configuration
export const CONFIG = {
    // App Info
    APP_NAME: 'Sistem Informasi Inventaris',
    APP_VERSION: '1.0.0',
    APP_AUTHOR: 'AI Assistant',

    // LocalStorage Keys
    STORAGE_KEYS: {
        BARANG: 'barang',
        SUPPLIER: 'supplier',
        PEMINJAMAN: 'peminjaman',
        BARANG_MASUK: 'barangMasuk',
        BARANG_KELUAR: 'barangKeluar',
        USER: 'user',
        CURRENT_USER: 'currentUser',
    },

    // Default User
    DEFAULT_USER: {
        username: 'admin',
        password: 'admin',
        role: 'administrator',
    },

    // Stock Levels
    STOCK_LEVELS: {
        CRITICAL: 0,      // Out of stock
        LOW: 5,            // Low stock
        MEDIUM: 10,        // Medium stock
        HIGH: 50,          // High stock
    },

    // Colors
    COLORS: {
        PRIMARY: '#3B82F6',
        PRIMARY_DARK: '#1E40AF',
        SECONDARY: '#10B981',
        SECONDARY_DARK: '#059669',
        ACCENT: '#F59E0B',
        DANGER: '#EF4444',
        SUCCESS: '#10B981',
        WARNING: '#F59E0B',
        INFO: '#3B82F6',
    },

    // Date Format
    DATE_FORMAT: 'YYYY-MM-DD',
    DISPLAY_DATE_FORMAT: 'dd MMM yyyy',

    // Pagination
    ITEMS_PER_PAGE: 10,
    MAX_ITEMS_PER_PAGE: 100,

    // Validation Rules
    VALIDATION: {
        MIN_PASSWORD_LENGTH: 6,
        MAX_PASSWORD_LENGTH: 50,
        MIN_USERNAME_LENGTH: 3,
        MAX_USERNAME_LENGTH: 30,
        MIN_PRODUCT_CODE_LENGTH: 3,
        MAX_PRODUCT_CODE_LENGTH: 10,
        MIN_QUANTITY: 1,
        MAX_QUANTITY: 10000,
    },

    // Notification Settings
    NOTIFICATION: {
        DURATION_SUCCESS: 3000,
        DURATION_ERROR: 4000,
        DURATION_WARNING: 3500,
        DURATION_INFO: 3000,
        POSITION: 'top-right',
    },

    // Table Settings
    TABLE: {
        SORTABLE: true,
        SEARCHABLE: true,
        PAGEABLE: true,
        DEFAULT_SORT: 'name',
        DEFAULT_SORT_ORDER: 'asc',
    },

    // Features
    FEATURES: {
        ENABLE_NOTIFICATIONS: true,
        ENABLE_EXPORT_PDF: false, // Mock only
        ENABLE_BARCODE_SCAN: false,
        ENABLE_DARK_MODE_TOGGLE: true,
        ENABLE_MULTIPLE_USERS: false,
    },

    // API Settings (for future integration)
    API: {
        BASE_URL: 'http://localhost:3000/api',
        TIMEOUT: 10000,
        RETRY_ATTEMPTS: 3,
    },

    // Cache Settings
    CACHE: {
        ENABLE: true,
        DURATION: 3600000, // 1 hour in ms
    },

    // Logging
    LOGGING: {
        ENABLE: true,
        LEVEL: 'info', // 'debug', 'info', 'warn', 'error'
    },

    // Page Titles
    PAGE_TITLES: {
        dashboard: 'Dashboard',
        barang: 'Data Barang',
        supplier: 'Data Supplier',
        peminjaman: 'Peminjaman',
        'barang-masuk': 'Barang Masuk',
        'barang-keluar': 'Barang Keluar',
        laporan: 'Laporan',
        'ganti-password': 'Ganti Password',
    },

    // Status Options
    STATUS_OPTIONS: {
        LOAN_STATUS: ['Dipinjam', 'Dikembalikan'],
        ITEM_STATUS: ['Aktif', 'Nonaktif'],
        REQUEST_STATUS: ['Pending', 'Approved', 'Rejected'],
    },

    // Category Options
    CATEGORIES: [
        'Elektronik',
        'Furniture',
        'Stationery',
        'Tools',
        'Clothing',
        'Books',
        'Other',
    ],

    // Locations
    LOCATIONS: [
        'Rak A1',
        'Rak A2',
        'Rak B1',
        'Rak B2',
        'Gudang',
        'Storage',
    ],

    // Shortcuts
    KEYBOARD_SHORTCUTS: {
        SEARCH: 'ctrl+k',
        NEW_ITEM: 'ctrl+n',
        SAVE: 'ctrl+s',
        ESCAPE: 'Escape',
    },
};

/**
 * Get config value
 * @param {string} key - Config key path (e.g., 'COLORS.PRIMARY')
 * @returns {any} Config value
 */
export function getConfig(key) {
    const keys = key.split('.');
    let value = CONFIG;

    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return undefined;
        }
    }

    return value;
}

/**
 * Update config value
 * @param {string} key - Config key path
 * @param {any} value - New value
 */
export function setConfig(key, value) {
    const keys = key.split('.');
    let obj = CONFIG;

    for (let i = 0; i < keys.length - 1; i++) {
        if (!(keys[i] in obj)) {
            obj[keys[i]] = {};
        }
        obj = obj[keys[i]];
    }

    obj[keys[keys.length - 1]] = value;
}

export default CONFIG;

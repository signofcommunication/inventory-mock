// utils/helpers.js - Helper functions
export class Helpers {
    /**
     * Format date to Indonesian format
     * @param {string} dateString - YYYY-MM-DD format
     * @returns {string} - Formatted date
     */
    static formatDateToIndonesian(dateString) {
        if (!dateString) return '-';

        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            locale: 'id-ID'
        };

        return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    /**
     * Format currency to IDR
     * @param {number} amount
     * @returns {string}
     */
    static formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    }

    /**
     * Format number with thousand separator
     * @param {number} num
     * @returns {string}
     */
    static formatNumber(num) {
        return new Intl.NumberFormat('id-ID').format(num);
    }

    /**
     * Generate unique ID
     * @returns {string}
     */
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    /**
     * Truncate text
     * @param {string} text
     * @param {number} length
     * @returns {string}
     */
    static truncate(text, length = 50) {
        if (!text) return '';
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    }

    /**
     * Get today's date in YYYY-MM-DD format
     * @returns {string}
     */
    static getTodayDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    /**
     * Calculate days between two dates
     * @param {string} date1 - YYYY-MM-DD
     * @param {string} date2 - YYYY-MM-DD
     * @returns {number}
     */
    static daysBetween(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);

        const diffTime = Math.abs(d2 - d1);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return diffDays;
    }

    /**
     * Check if date is overdue
     * @param {string} targetDate - YYYY-MM-DD
     * @returns {boolean}
     */
    static isOverdue(targetDate) {
        const today = new Date();
        const target = new Date(targetDate);

        today.setHours(0, 0, 0, 0);
        target.setHours(0, 0, 0, 0);

        return target < today;
    }

    /**
     * Get status badge color
     * @param {string} status
     * @returns {string}
     */
    static getStatusColor(status) {
        const colors = {
            'Dipinjam': 'badge-warning',
            'Dikembalikan': 'badge-success',
            'Aktif': 'badge-success',
            'Nonaktif': 'badge-danger',
            'Pending': 'badge-warning',
            'Selesai': 'badge-success'
        };

        return colors[status] || 'badge-info';
    }

    /**
     * Debounce function
     * @param {Function} func
     * @param {number} wait
     * @returns {Function}
     */
    static debounce(func, wait) {
        let timeout;

        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };

            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Throttle function
     * @param {Function} func
     * @param {number} limit
     * @returns {Function}
     */
    static throttle(func, limit) {
        let inThrottle;

        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Deep clone object
     * @param {Object} obj
     * @returns {Object}
     */
    static deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    /**
     * Sort array of objects
     * @param {Array} arr
     * @param {string} key
     * @param {string} order - 'asc' or 'desc'
     * @returns {Array}
     */
    static sortByKey(arr, key, order = 'asc') {
        const sorted = [...arr].sort((a, b) => {
            if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    }

    /**
     * Filter array of objects
     * @param {Array} arr
     * @param {string} key
     * @param {string} searchTerm
     * @returns {Array}
     */
    static filterBySearchTerm(arr, searchTerm, ...keys) {
        const term = searchTerm.toLowerCase();

        return arr.filter(item => {
            return keys.some(key => {
                const value = item[key];
                return value && value.toString().toLowerCase().includes(term);
            });
        });
    }

    /**
     * Export array to CSV
     * @param {Array} data
     * @param {Array} headers
     * @param {string} filename
     */
    static exportToCSV(data, headers, filename = 'export.csv') {
        let csv = headers.join(',') + '\n';

        data.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                // Escape quotes and wrap in quotes if contains comma
                return typeof value === 'string' && value.includes(',')
                    ? `"${value.replace(/"/g, '""')}"`
                    : value;
            });
            csv += values.join(',') + '\n';
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

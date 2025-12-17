// utils/validators.js - Form validation utilities
export class Validators {
    /**
     * Validate email format
     * @param {string} email
     * @returns {boolean}
     */
    static isEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate phone number (Indonesian format)
     * @param {string} phone
     * @returns {boolean}
     */
    static isPhoneNumber(phone) {
        const phoneRegex = /^(\+62|62|0)[0-9]{9,12}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    /**
     * Validate required field
     * @param {string} value
     * @returns {boolean}
     */
    static isRequired(value) {
        return value && value.trim().length > 0;
    }

    /**
     * Validate minimum length
     * @param {string} value
     * @param {number} min
     * @returns {boolean}
     */
    static minLength(value, min) {
        return value.length >= min;
    }

    /**
     * Validate maximum length
     * @param {string} value
     * @param {number} max
     * @returns {boolean}
     */
    static maxLength(value, max) {
        return value.length <= max;
    }

    /**
     * Validate number is positive
     * @param {number} value
     * @returns {boolean}
     */
    static isPositive(value) {
        return Number(value) > 0;
    }

    /**
     * Validate date format (YYYY-MM-DD)
     * @param {string} dateString
     * @returns {boolean}
     */
    static isValidDate(dateString) {
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!regex.test(dateString)) return false;

        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    }

    /**
     * Validate date is not in the past
     * @param {string} dateString
     * @returns {boolean}
     */
    static isDateNotInPast(dateString) {
        const inputDate = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return inputDate >= today;
    }

    /**
     * Validate product code format
     * @param {string} code
     * @returns {boolean}
     */
    static isValidProductCode(code) {
        return /^[A-Z0-9]{3,10}$/.test(code);
    }

    /**
     * Validate stock number
     * @param {number} stock
     * @returns {boolean}
     */
    static isValidStock(stock) {
        return Number.isInteger(Number(stock)) && Number(stock) >= 0;
    }

    /**
     * Get validation error message
     * @param {string} fieldName
     * @param {string} rule
     * @returns {string}
     */
    static getErrorMessage(fieldName, rule) {
        const messages = {
            required: `${fieldName} harus diisi`,
            email: `${fieldName} harus berupa email yang valid`,
            phone: `${fieldName} harus berupa nomor telepon yang valid`,
            minLength: `${fieldName} minimal harus {length} karakter`,
            maxLength: `${fieldName} maksimal {length} karakter`,
            positive: `${fieldName} harus berupa angka positif`,
            date: `${fieldName} harus berupa tanggal yang valid`,
            notInPast: `${fieldName} tidak boleh di masa lalu`,
            productCode: `${fieldName} harus format kode yang valid`,
            stock: `${fieldName} harus berupa angka positif`
        };

        return messages[rule] || `${fieldName} tidak valid`;
    }
}

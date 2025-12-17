// utils/notifications.js - Toast notification system
export class Notification {
    /**
     * Show a success toast notification
     * @param {string} message - The message to display
     * @param {number} duration - Duration in ms (default: 3000)
     */
    static success(message, duration = 3000) {
        this.show(message, 'success', duration);
    }

    /**
     * Show an error toast notification
     * @param {string} message - The message to display
     * @param {number} duration - Duration in ms (default: 3000)
     */
    static error(message, duration = 3000) {
        this.show(message, 'error', duration);
    }

    /**
     * Show a warning toast notification
     * @param {string} message - The message to display
     * @param {number} duration - Duration in ms (default: 3000)
     */
    static warning(message, duration = 3000) {
        this.show(message, 'warning', duration);
    }

    /**
     * Show an info toast notification
     * @param {string} message - The message to display
     * @param {number} duration - Duration in ms (default: 3000)
     */
    static info(message, duration = 3000) {
        this.show(message, 'info', duration);
    }

    /**
     * Internal method to display notification
     * @private
     */
    static show(message, type = 'info', duration = 3000) {
        // Create container if it doesn't exist
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                max-width: 400px;
                pointer-events: none;
            `;
            document.body.appendChild(container);
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            margin-bottom: 10px;
            padding: 16px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
            pointer-events: auto;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        `;

        // Set background color based on type
        const colors = {
            success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            error: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            info: 'linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)'
        };

        notification.style.background = colors[type] || colors.info;

        // Create icon based on type
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };

        const icon = document.createElement('i');
        icon.className = `fas fa-${icons[type]}`;
        icon.style.cssText = 'font-size: 20px; flex-shrink: 0;';

        // Create message element
        const messageEl = document.createElement('span');
        messageEl.textContent = message;
        messageEl.style.cssText = 'flex: 1;';

        notification.appendChild(icon);
        notification.appendChild(messageEl);
        container.appendChild(notification);

        // Add animation keyframes if not already present
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove notification after duration
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, duration);
    }
}

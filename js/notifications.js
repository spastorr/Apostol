/**
 * NOTIFICATIONS MODULE
 * Handles all notification display and management
 */

const Notifications = {
    /**
     * Show a notification
     * @param {string} message - The notification message
     * @param {string} type - Type of notification ('success', 'error', 'warning', 'info')
     * @param {number} duration - Duration in milliseconds (0 = manual)
     */
    show(message, type = 'success', duration = 4000) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification-toast');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
            min-width: 300px;
            padding: var(--spacing-lg);
            border-radius: 16px;
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
            animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            font-family: inherit;
            font-size: var(--font-size-sm);
            line-height: 1.5;
            cursor: pointer;
            transition: all 0.2s ease;
        `;

        // Style based on type
        if (type === 'success') {
            notification.style.background = 'rgba(34, 197, 94, 0.95)';
            notification.style.border = '1px solid rgba(34, 197, 94, 0.3)';
            notification.style.color = 'white';
        } else if (type === 'error') {
            notification.style.background = 'rgba(239, 68, 68, 0.95)';
            notification.style.border = '1px solid rgba(239, 68, 68, 0.3)';
            notification.style.color = 'white';
        } else if (type === 'warning') {
            notification.style.background = 'rgba(245, 158, 11, 0.95)';
            notification.style.border = '1px solid rgba(245, 158, 11, 0.3)';
            notification.style.color = 'white';
        } else if (type === 'info') {
            notification.style.background = 'rgba(59, 130, 246, 0.95)';
            notification.style.border = '1px solid rgba(59, 130, 246, 0.3)';
            notification.style.color = 'white';
        }

        // Notification content
        notification.innerHTML = `
            <div style="display: flex; align-items: flex-start; gap: var(--spacing-md);">
                <div style="flex-shrink: 0; margin-top: 2px;">
                    ${type === 'success' ? '<i class="fa-solid fa-check-circle" style="font-size: 20px;"></i>' :
                      type === 'error' ? '<i class="fa-solid fa-exclamation-triangle" style="font-size: 20px;"></i>' :
                      type === 'warning' ? '<i class="fa-solid fa-exclamation-circle" style="font-size: 20px;"></i>' :
                      '<i class="fa-solid fa-info-circle" style="font-size: 20px;"></i>'}
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; margin-bottom: var(--spacing-xs);">
                        ${type === 'success' ? '¡Éxito!' :
                          type === 'error' ? 'Error' :
                          type === 'warning' ? 'Advertencia' :
                          'Información'}
                    </div>
                    <div>${message}</div>
                </div>
                <button class="notification-close" style="
                    background: none;
                    border: none;
                    color: inherit;
                    cursor: pointer;
                    padding: var(--spacing-xs);
                    border-radius: 50%;
                    transition: background-color 0.2s ease;
                    flex-shrink: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">
                    <i class="fa-solid fa-xmark" style="font-size: 12px;"></i>
                </button>
            </div>
        `;

        // Add styles
        this.addNotificationStyles();

        // Add functionality
        document.body.appendChild(notification);

        // Close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });

        // Close on click
        notification.addEventListener('click', () => {
            this.removeNotification(notification);
        });

        // Auto-remove after duration
        if (duration > 0) {
            setTimeout(() => {
                if (notification.parentNode) {
                    this.removeNotification(notification);
                }
            }, duration);
        }
    },

    /**
     * Show loading notification
     * @param {string} message - Loading message
     * @param {number} duration - Duration in milliseconds
     */
    showLoading(message = 'Procesando...', duration = 0) {
        this.show(message, 'info', duration);
        const notification = document.querySelector('.notification-toast');
        if (notification) {
            const iconContainer = notification.querySelector('div:first-child');
            iconContainer.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="font-size: 20px;"></i>';
        }
    },

    /**
     * Update existing notification
     * @param {string} message - New message
     * @param {string} type - New type
     */
    update(message, type = 'info') {
        const notification = document.querySelector('.notification-toast');
        if (notification) {
            // Update content
            const messageDiv = notification.querySelector('div:last-child div:last-child');
            if (messageDiv) {
                messageDiv.textContent = message;
            }

            // Update type and styles
            if (type === 'success') {
                notification.style.background = 'rgba(34, 197, 94, 0.95)';
                notification.style.border = '1px solid rgba(34, 197, 94, 0.3)';
                const iconContainer = notification.querySelector('div:first-child');
                iconContainer.innerHTML = '<i class="fa-solid fa-check-circle" style="font-size: 20px;"></i>';
                const titleDiv = notification.querySelector('div:last-child div:first-child');
                if (titleDiv) titleDiv.textContent = '¡Éxito!';
            } else if (type === 'error') {
                notification.style.background = 'rgba(239, 68, 68, 0.95)';
                notification.style.border = '1px solid rgba(239, 68, 68, 0.3)';
                const iconContainer = notification.querySelector('div:first-child');
                iconContainer.innerHTML = '<i class="fa-solid fa-exclamation-triangle" style="font-size: 20px;"></i>';
                const titleDiv = notification.querySelector('div:last-child div:first-child');
                if (titleDiv) titleDiv.textContent = 'Error';
            }
        }
    },

    /**
     * Remove a specific notification
     * @param {HTMLElement} notification - Notification element to remove
     */
    removeNotification(notification) {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    },

    /**
     * Clear all notifications
     */
    clearAll() {
        const notifications = document.querySelectorAll('.notification-toast');
        notifications.forEach(notification => {
            this.removeNotification(notification);
        });
    },

    /**
     * Add notification styles to document
     */
    addNotificationStyles() {
        if (document.getElementById('notification-styles')) return;

        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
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
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.2) !important;
            }
            @media (max-width: 480px) {
                .notification-toast {
                    right: 10px !important;
                    left: 10px !important;
                    max-width: none !important;
                    min-width: auto !important;
                }
            }
        `;
        document.head.appendChild(style);
    },

    /**
     * Show welcome notification for first visit
     */
    showWelcomeNotification() {
        const hasVisited = localStorage.getItem('apostol_visited');
        if (!hasVisited) {
            setTimeout(() => {
                this.show('¡Bienvenido a Apostol! Explora nuestras secciones de lecturas, oraciones y más. 🙏', 'info', 8000);
                localStorage.setItem('apostol_visited', 'true');
            }, 2000);
        }
    },

    /**
     * Show donation reminder
     */
    showDonationReminder() {
        const lastReminder = localStorage.getItem('apostol_donation_reminder');
        const now = Date.now();
        const oneWeek = 7 * 24 * 60 * 60 * 1000; // 1 week in ms

        if (!lastReminder || (now - parseInt(lastReminder)) > oneWeek) {
            setTimeout(() => {
                this.show('¿Te gusta Apostol? Considera hacer una pequeña donación para mantener esta herramienta gratuita para todos. ❤️', 'info', 10000);
                localStorage.setItem('apostol_donation_reminder', now.toString());
            }, 15000); // Show after 15 seconds of use
        }
    }
};

// Export for use in other modules
window.Notifications = Notifications;

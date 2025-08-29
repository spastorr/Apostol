/**
 * AUTHENTICATION MODULE
 * Handles authentication modals and user management
 */

// Global variables for authentication
let currentUser = null;

// Password strength checker function
function checkPasswordStrength(password) {
    const strengthBar = document.getElementById('passwordStrength');
    const bars = strengthBar.querySelectorAll('.strength-bar');

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    bars.forEach((bar, index) => {
        bar.style.background = index < strength ? '#4CAF50' : '#ddd';
    });
}

// Modal management functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function switchToModal(modalId) {
    // Close all modals first
    document.querySelectorAll('.auth-modal').forEach(modal => {
        modal.style.display = 'none';
    });

    // Show target modal
    showModal(modalId);
}

// Authentication status management
function updateAuthStatus(isLoggedIn) {
    const guestSection = document.getElementById('guestUserSection');
    const loggedSection = document.getElementById('loggedUserSection');
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');

    if (isLoggedIn && currentUser) {
        // Show logged-in user section
        if (guestSection) guestSection.style.display = 'none';
        if (loggedSection) loggedSection.style.display = 'block';

        // Update user information
        if (userAvatar) {
            const initial = currentUser.firstName.charAt(0).toUpperCase();
            userAvatar.textContent = initial;
        }

        if (userName) {
            userName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }

        if (userEmail) {
            userEmail.textContent = currentUser.email;
        }

    } else {
        // Show guest section
        if (guestSection) guestSection.style.display = 'block';
        if (loggedSection) loggedSection.style.display = 'none';
    }
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('apostol_user');
    updateAuthStatus(false);
    showNotification('Sesión cerrada exitosamente', 'success');
}

// Load user from localStorage on page load
function loadUserFromStorage() {
    const savedUser = localStorage.getItem('apostol_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthStatus(true);
    } else {
        updateAuthStatus(false);
    }
}

const Auth = {
    /**
     * Initialize authentication system
     */
    init() {
        // Load user from localStorage
        loadUserFromStorage();

        // Setup modal event listeners
        this.setupModalEventListeners();

        console.log('Authentication system initialized');
    },

    /**
     * Show login modal
     */
    showLoginModal() {
        showModal('loginModal');
    },

    /**
     * Show preferences modal (placeholder)
     */
    showPreferences() {
        if (window.Notifications) {
            window.Notifications.show('Funcionalidad de preferencias próximamente disponible', 'info');
        }
    },

    /**
     * Show FAQ modal (placeholder)
     */
    showFAQ() {
        if (window.Notifications) {
            window.Notifications.show('Funcionalidad de ayuda próximamente disponible', 'info');
        }
    },

    /**
     * Show contact modal (placeholder)
     */
    showContact() {
        if (window.Notifications) {
            window.Notifications.show('Funcionalidad de contacto próximamente disponible', 'info');
        }
    },

    /**
     * Show logout confirmation modal
     */
    showLogoutConfirmation() {
        const modal = document.getElementById('logoutConfirmModal');
        if (!modal) {
            console.error('Logout confirmation modal not found');
            return;
        }

        // Show the modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Setup event listeners
        this.setupLogoutConfirmationListeners();

        // Focus on cancel button for safety
        setTimeout(() => {
            const cancelBtn = document.getElementById('cancelLogoutBtn');
            if (cancelBtn) cancelBtn.focus();
        }, 100);
    },

    /**
     * Setup logout confirmation modal listeners
     */
    setupLogoutConfirmationListeners() {
        // Close modal buttons
        const closeBtn = document.getElementById('closeLogoutConfirmModal');
        const cancelBtn = document.getElementById('cancelLogoutBtn');
        const confirmBtn = document.getElementById('confirmLogoutBtn');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeLogoutConfirmation());
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.closeLogoutConfirmation());
        }

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => this.handleConfirmLogout());
        }

        // Close on outside click
        const modal = document.getElementById('logoutConfirmModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeLogoutConfirmation();
                }
            });
        }

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                this.closeLogoutConfirmation();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    },

    /**
     * Close logout confirmation modal
     */
    closeLogoutConfirmation() {
        const modal = document.getElementById('logoutConfirmModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    },

    /**
     * Handle logout confirmation
     */
    handleConfirmLogout() {
        const confirmBtn = document.getElementById('confirmLogoutBtn');
        if (!confirmBtn) return;

        // Add loading state
        const originalText = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Cerrando...';
        confirmBtn.disabled = true;

        // Small delay for better UX
        setTimeout(() => {
            // Execute logout
            this.logout();

            // Close modal
            this.closeLogoutConfirmation();

            // Show success notification
            if (window.Notifications) {
                window.Notifications.show('Sesión cerrada exitosamente', 'info');
            }
        }, 800);
    },

    /**
     * Logout function
     */
    logout() {
        currentUser = null;
        localStorage.removeItem('apostol_user');
        updateAuthStatus(false);
    },

    /**
     * Setup modal event listeners
     */
    setupModalEventListeners() {
        // Close modal buttons
        const closeLoginBtn = document.getElementById('closeLoginModal');
        const closeRegisterBtn = document.getElementById('closeRegisterModal');
        const closeForgotBtn = document.getElementById('closeForgotPasswordModal');

        if (closeLoginBtn) {
            closeLoginBtn.addEventListener('click', () => closeModal('loginModal'));
        }
        if (closeRegisterBtn) {
            closeRegisterBtn.addEventListener('click', () => closeModal('registerModal'));
        }
        if (closeForgotBtn) {
            closeForgotBtn.addEventListener('click', () => closeModal('forgotPasswordModal'));
        }

        // Switch modal buttons
        const switchToRegisterBtn = document.getElementById('switchToRegister');
        const switchToLoginBtn = document.getElementById('switchToLogin');
        const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
        const backToLoginBtn = document.getElementById('backToLoginFromForgot');

        if (switchToRegisterBtn) {
            switchToRegisterBtn.addEventListener('click', () => switchToModal('registerModal'));
        }
        if (switchToLoginBtn) {
            switchToLoginBtn.addEventListener('click', () => switchToModal('loginModal'));
        }
        if (forgotPasswordBtn) {
            forgotPasswordBtn.addEventListener('click', () => switchToModal('forgotPasswordModal'));
        }
        if (backToLoginBtn) {
            backToLoginBtn.addEventListener('click', () => switchToModal('loginModal'));
        }

        // Form submissions
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const forgotForm = document.getElementById('forgotPasswordForm');

        if (loginForm) {
            loginForm.addEventListener('submit', this.handleLogin.bind(this));
        }
        if (registerForm) {
            registerForm.addEventListener('submit', this.handleRegister.bind(this));
        }
        if (forgotForm) {
            forgotForm.addEventListener('submit', this.handleForgotPassword.bind(this));
        }

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('auth-modal')) {
                closeModal(e.target.id);
            }
        });

        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModals = document.querySelectorAll('.auth-modal[style*="display: flex"]');
                openModals.forEach(modal => closeModal(modal.id));
            }
        });
    },

    /**
     * Handle login form submission
     */
    async handleLogin(e) {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const loginBtn = document.getElementById('loginBtn');

        if (!email || !password) {
            showNotification('Por favor completa todos los campos', 'warning');
            return;
        }

        // Show loading state
        loginBtn.disabled = true;
        loginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Iniciando...';

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Check if user exists in localStorage (simulated user database)
            const users = JSON.parse(localStorage.getItem('apostol_users') || '[]');
            const user = users.find(u => u.email === email);

            if (user) {
                // Check password (in production, this should be hashed and verified server-side)
                if (user.password === password) {
                    currentUser = user;
                    localStorage.setItem('apostol_user', JSON.stringify(currentUser));
                    updateAuthStatus(true);
                    closeModal('loginModal');
                    showNotification(`¡Bienvenido de vuelta, ${user.firstName}!`, 'success');

                    // Clear form
                    document.getElementById('loginForm').reset();
                } else {
                    showNotification('Contraseña incorrecta', 'error');
                }
            } else {
                showNotification('Usuario no encontrado. ¿Quieres registrarte?', 'error');
            }
        } catch (error) {
            showNotification('Error al iniciar sesión. Inténtalo nuevamente.', 'error');
        } finally {
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fa-solid fa-sign-in-alt"></i> Iniciar Sesión';
        }
    },

    /**
     * Handle register form submission
     */
    async handleRegister(e) {
        e.preventDefault();

        const firstName = document.getElementById('registerFirstName').value.trim();
        const lastName = document.getElementById('registerLastName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const registerBtn = document.getElementById('registerBtn');

        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            showNotification('Por favor completa todos los campos', 'warning');
            return;
        }

        if (password !== confirmPassword) {
            showNotification('Las contraseñas no coinciden', 'error');
            return;
        }

        if (password.length < 6) {
            showNotification('La contraseña debe tener al menos 6 caracteres', 'warning');
            return;
        }

        // Show loading state
        registerBtn.disabled = true;
        registerBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creando...';

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('apostol_users') || '[]');
            const existingUser = users.find(u => u.email === email);

            if (existingUser) {
                showNotification('Ya existe una cuenta con este email', 'error');
                return;
            }

            // Create new user
            const newUser = {
                id: Date.now(),
                firstName,
                lastName,
                email,
                password, // In production, this should be hashed
                avatar: null,
                createdAt: new Date().toISOString(),
                isAdmin: false
            };

            // Save to simulated database
            users.push(newUser);
            localStorage.setItem('apostol_users', JSON.stringify(users));

            // Auto-login
            currentUser = newUser;
            localStorage.setItem('apostol_user', JSON.stringify(currentUser));
            updateAuthStatus(true);
            closeModal('registerModal');
            showNotification(`¡Bienvenido a Apostol, ${firstName}!`, 'success');

            // Clear form
            document.getElementById('registerForm').reset();

        } catch (error) {
            showNotification('Error al crear la cuenta. Inténtalo nuevamente.', 'error');
        } finally {
            registerBtn.disabled = false;
            registerBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Crear Cuenta';
        }
    },

    /**
     * Handle forgot password form submission
     */
    async handleForgotPassword(e) {
        e.preventDefault();

        const email = document.getElementById('forgotPasswordEmail').value.trim();
        const forgotBtn = document.getElementById('forgotPasswordSubmitBtn');

        if (!email) {
            showNotification('Por favor ingresa tu email', 'warning');
            return;
        }

        // Show loading state
        forgotBtn.disabled = true;
        forgotBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Check if user exists
            const users = JSON.parse(localStorage.getItem('apostol_users') || '[]');
            const user = users.find(u => u.email === email);

            if (user) {
                // Simulate sending reset email
                showNotification('Hemos enviado un enlace de recuperación a tu email', 'success');
                closeModal('forgotPasswordModal');
                switchToModal('loginModal');
            } else {
                showNotification('No encontramos una cuenta con ese email', 'error');
            }

            // Clear form
            document.getElementById('forgotPasswordForm').reset();

        } catch (error) {
            showNotification('Error al procesar la solicitud. Inténtalo nuevamente.', 'error');
        } finally {
            forgotBtn.disabled = false;
            forgotBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar Enlace';
        }
    },

    /**
     * Show about modal
     */
    showAboutModal() {
        // Create overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.id = 'aboutModal';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(8px);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
            overflow-y: auto;
            padding: var(--spacing-lg) 0;
        `;

        // Modal content
        modalOverlay.innerHTML = `
            <div style="
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 20px;
                padding: var(--spacing-xl);
                max-width: 600px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
                animation: slideUp 0.3s ease;
            ">
                <button id="closeAboutModal" style="
                    position: absolute;
                    top: var(--spacing-md);
                    right: var(--spacing-md);
                    background: rgba(0, 0, 0, 0.1);
                    border: none;
                    font-size: var(--font-size-lg);
                    color: #666;
                    cursor: pointer;
                    padding: var(--spacing-xs);
                    border-radius: 50%;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s ease;
                " onmouseover="this.style.background='rgba(0,0,0,0.2)'" onmouseout="this.style.background='rgba(0,0,0,0.1)'">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div style="text-align: center; margin-bottom: var(--spacing-xl);">
                    <i class="fa-solid fa-cross" style="font-size: 4rem; color: #e91e63; margin-bottom: var(--spacing-lg); filter: drop-shadow(0 2px 4px rgba(233, 30, 99, 0.3));"></i>
                    <h1 style="color: #1a1a1a; margin: 0 0 var(--spacing-sm) 0; font-weight: 700; font-size: 2.5rem;">Acerca de Apostol</h1>
                    <p style="color: #555; margin: 0; font-size: var(--font-size-lg); line-height: 1.5;">Tu compañero espiritual católico</p>
                </div>

                <div style="margin-bottom: var(--spacing-xl);">
                    <div style="margin-bottom: var(--spacing-xl);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-cross" style="color: #e91e63; margin-right: var(--spacing-sm);"></i>
                            Nuestra Misión
                        </h3>
                        <p style="color: #555; line-height: 1.6; margin: 0;">
                            Apostol es tu compañero espiritual católico diseñado para acompañarte en tu camino de fe. Nuestra misión es facilitar el encuentro diario con Dios a través de herramientas prácticas y espirituales que fortalecen tu relación con Cristo y la Iglesia.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-xl);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-heart" style="color: #e91e63; margin-right: var(--spacing-sm);"></i>
                            Lo que Ofrecemos
                        </h3>
                        <ul style="color: #555; padding-left: var(--spacing-lg); margin: 0;">
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong style="color: #1a1a1a;">Lecturas Diarias:</strong> Accede a las lecturas bíblicas del día con explicaciones y reflexiones.
                            </li>
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong style="color: #1a1a1a;">Oraciones Católicas:</strong> Una colección completa de oraciones tradicionales y contemporáneas.
                            </li>
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong style="color: #1a1a1a;">Examen de Conciencia:</strong> Guías personalizadas para la reflexión espiritual según tu edad y situación.
                            </li>
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong style="color: #1a1a1a;">Noticias del Vaticano:</strong> Mantente informado sobre las últimas noticias de la Iglesia Católica.
                            </li>
                            <li style="line-height: 1.5;">
                                <strong style="color: #1a1a1a;">Favoritos Personales:</strong> Guarda y organiza tu contenido espiritual favorito.
                            </li>
                        </ul>
                    </div>

                    <div style="margin-bottom: var(--spacing-xl);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-shield-halved" style="color: #4CAF50; margin-right: var(--spacing-sm);"></i>
                            Basado en la Tradición
                        </h3>
                        <p style="color: #555; line-height: 1.6; margin: 0;">
                            Todos nuestros contenidos están inspirados en la Sagrada Escritura, la Tradición de la Iglesia Católica, el Catecismo y la espiritualidad de los santos. Apostol respeta y promueve la doctrina católica en todas sus secciones.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-xl);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-users" style="color: #2196F3; margin-right: var(--spacing-sm);"></i>
                            Para Toda la Comunidad
                        </h3>
                        <p style="color: #555; line-height: 1.6; margin: 0;">
                            Apostol está diseñado para católicos de todas las edades y situaciones de vida. Desde niños aprendiendo las primeras oraciones, hasta jóvenes discerniendo su vocación, adultos fortaleciendo su fe, y ancianos profundizando su relación con Dios.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-xl);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-mobile-screen" style="color: #FF9800; margin-right: var(--spacing-sm);"></i>
                            Tecnología al Servicio de la Fe
                        </h3>
                        <p style="color: #555; line-height: 1.6; margin: 0;">
                            Utilizamos la mejor tecnología para hacer que tu experiencia espiritual sea fluida y accesible. Nuestra aplicación web responsiva funciona perfectamente en móviles, tablets y computadoras, permitiéndote conectar con Dios dondequiera que estés.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin-bottom: var(--spacing-md); display: flex; align-items: center; font-size: 1.5rem;">
                            <i class="fa-solid fa-pray" style="color: #9C27B0; margin-right: var(--spacing-sm);"></i>
                            Únete a Nuestra Comunidad
                        </h3>
                        <p style="color: #555; line-height: 1.6; margin: 0;">
                            Apostol no es solo una aplicación, es una comunidad de fe. Miles de católicos alrededor del mundo usan Apostol diariamente para nutrir su espiritualidad. Únete a nosotros en este camino de crecimiento espiritual y fortalece tu relación con Cristo.
                        </p>
                    </div>

                    <div style="text-align: center; padding: var(--spacing-lg); background: rgba(233, 30, 99, 0.05); border-radius: 12px; border: 1px solid rgba(233, 30, 99, 0.1);">
                        <p style="font-style: italic; color: #666; margin: 0; font-size: var(--font-size-lg);">
                            <i class="fa-solid fa-quote-left" style="color: #e91e63; margin-right: var(--spacing-xs); opacity: 0.7;"></i>
                            "Que el Señor Jesús esté siempre en tu corazón y te guíe en tu camino espiritual."
                            <i class="fa-solid fa-quote-right" style="color: #e91e63; margin-left: var(--spacing-xs); opacity: 0.7;"></i>
                        </p>
                    </div>
                </div>
            </div>
        `;

        // Add styles
        this.addAboutModalStyles();

        // Add functionality
        document.body.appendChild(modalOverlay);

        // Close button
        const closeBtn = modalOverlay.querySelector('#closeAboutModal');
        closeBtn.addEventListener('click', () => {
            this.closeAboutModal(modalOverlay);
        });

        // Close on outside click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                this.closeAboutModal(modalOverlay);
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape' && modalOverlay.parentNode) {
                modalOverlay.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    modalOverlay.remove();
                    document.removeEventListener('keydown', escapeHandler);
                }, 300);
            }
        });
    },

    /**
     * Close about modal
     * @param {HTMLElement} modalOverlay - The modal overlay to close
     */
    closeAboutModal(modalOverlay) {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modalOverlay.remove(), 300);
    },

    /**
     * Add about modal styles
     */
    addAboutModalStyles() {
        if (document.getElementById('about-modal-styles')) return;

        const style = document.createElement('style');
        style.id = 'about-modal-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
};

// Export for use in other modules
window.Auth = Auth;

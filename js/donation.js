/**
 * DONATION MODULE
 * Handles donation functionality and modal
 */

const Donation = {
    /**
     * Initialize donation system
     */
    init() {
        const donationBtn = document.getElementById('donationBtn');

        if (donationBtn) {
            donationBtn.addEventListener('click', this.handleDonation.bind(this));
        }

        // Initialize donation option buttons
        this.initDonationOptionButtons();
    },

    /**
     * Initialize donation option buttons
     */
    initDonationOptionButtons() {
        const optionButtons = document.querySelectorAll('.donation-option-btn');

        optionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleDonationOptionClick(e.target);
            });
        });
    },

    /**
     * Handle donation option button click
     * @param {HTMLElement} button - The clicked button
     */
    handleDonationOptionClick(button) {
        const amount = button.dataset.amount;

        // Remove active class from all buttons
        document.querySelectorAll('.donation-option-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Add active class to clicked button
        button.classList.add('active');

        // Show success message with selected amount
        if (window.Notifications) {
            window.Notifications.show(`Has seleccionado donar $${amount}. ¡Gracias por tu generosidad!`, 'success', 3000);
        }

        // Animate the main donation button
        const mainDonationBtn = document.getElementById('donationBtn');
        if (mainDonationBtn) {
            mainDonationBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                mainDonationBtn.style.transform = '';
            }, 200);
        }
    },

    /**
     * Handle donation button click
     */
    handleDonation() {
        // Animation feedback
        const donationBtn = document.getElementById('donationBtn');
        donationBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            donationBtn.style.transform = '';
        }, 150);

        // Show donation modal
        this.showDonationModal();
    },

    /**
     * Show donation modal
     */
    showDonationModal() {
        // Create overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.id = 'donationModal';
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
        `;

        // Modal content
        modalOverlay.innerHTML = `
            <div style="
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 20px;
                padding: var(--spacing-xl);
                max-width: 420px;
                width: 90%;
                position: relative;
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
                animation: slideUp 0.3s ease;
            ">
                <button id="closeDonationModal" style="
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
                    transition: all 0.2s ease;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                " onmouseover="this.style.background='rgba(0,0,0,0.2)'" onmouseout="this.style.background='rgba(0,0,0,0.1)'">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div style="text-align: center; margin-bottom: var(--spacing-lg);">
                    <i class="fa-solid fa-heart" style="font-size: 3rem; color: #e91e63; margin-bottom: var(--spacing-md); filter: drop-shadow(0 2px 4px rgba(233, 30, 99, 0.3));"></i>
                    <h2 style="color: #1a1a1a; margin: 0 0 var(--spacing-sm) 0; font-weight: 700;">Apoya Apostol</h2>
                    <p style="color: #555; margin: 0; line-height: 1.5;">Tu generosidad nos ayuda a mantener esta herramienta espiritual gratuita para todos.</p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-lg);">
                    <button class="donation-amount" data-amount="5">
                        <div style="font-size: var(--font-size-lg); font-weight: 700; color: #1a1a1a;">$5</div>
                        <div style="font-size: var(--font-size-sm); color: #666;">Café mensual</div>
                    </button>
                    <button class="donation-amount" data-amount="10">
                        <div style="font-size: var(--font-size-lg); font-weight: 700; color: #1a1a1a;">$10</div>
                        <div style="font-size: var(--font-size-sm); color: #666;">Almuerzo</div>
                    </button>
                    <button class="donation-amount" data-amount="25">
                        <div style="font-size: var(--font-size-lg); font-weight: 700; color: #1a1a1a;">$25</div>
                        <div style="font-size: var(--font-size-sm); color: #666;">Cena especial</div>
                    </button>
                    <button class="donation-amount" data-amount="50">
                        <div style="font-size: var(--font-size-lg); font-weight: 700; color: #1a1a1a;">$50</div>
                        <div style="font-size: var(--font-size-sm); color: #666;">Gran apoyo</div>
                    </button>
                </div>

                <div style="margin-bottom: var(--spacing-lg);">
                    <label style="display: block; margin-bottom: var(--spacing-sm); color: #1a1a1a; font-weight: 600;">
                        Otro monto:
                    </label>
                    <div style="position: relative;">
                        <span style="position: absolute; left: var(--spacing-md); top: 50%; transform: translateY(-50%); color: #333; font-weight: 600;">$</span>
                        <input type="number" id="customAmount" placeholder="0.00" min="1" style="
                            width: 100%;
                            padding: var(--spacing-md) var(--spacing-md) var(--spacing-md) calc(var(--spacing-md) + 20px);
                            border: 2px solid #e0e0e0;
                            border-radius: 12px;
                            background: #ffffff;
                            font-size: var(--font-size-base);
                            color: #1a1a1a;
                            outline: none;
                            transition: border-color 0.2s ease;
                        " onfocus="this.style.borderColor='#667eea'" onblur="this.style.borderColor='#e0e0e0'">
                    </div>
                </div>

                <button id="processDonation" style="
                    width: 100%;
                    padding: var(--spacing-md);
                    border: none;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    font-weight: 700;
                    font-size: var(--font-size-base);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.5);
                    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
                ">
                    <i class="fa-solid fa-lock" style="margin-right: var(--spacing-xs);"></i>
                    Procesar Donación Segura
                </button>

                <div style="text-align: center; margin-top: var(--spacing-md);">
                    <small style="color: #666; font-size: var(--font-size-xs);">
                        <i class="fa-solid fa-shield-halved" style="margin-right: var(--spacing-xs); color: #4CAF50;"></i>
                        Donación segura procesada por Stripe
                    </small>
                </div>
            </div>
        `;

        // Add styles
        this.addDonationStyles();

        // Add functionality
        document.body.appendChild(modalOverlay);

        // Handle buttons
        this.setupDonationButtons(modalOverlay);
    },

    /**
     * Setup donation button functionality
     * @param {HTMLElement} modalOverlay - The modal overlay element
     */
    setupDonationButtons(modalOverlay) {
        // Amount buttons
        const amountButtons = modalOverlay.querySelectorAll('.donation-amount');
        let selectedAmount = null;

        amountButtons.forEach(button => {
            button.addEventListener('click', () => {
                amountButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                selectedAmount = button.dataset.amount;
                document.getElementById('customAmount').value = '';
            });
        });

        // Custom amount input
        const customAmountInput = modalOverlay.querySelector('#customAmount');
        customAmountInput.addEventListener('input', () => {
            amountButtons.forEach(btn => btn.classList.remove('active'));
            selectedAmount = customAmountInput.value;
        });

        // Close button
        const closeBtn = modalOverlay.querySelector('#closeDonationModal');
        closeBtn.addEventListener('click', () => {
            this.closeDonationModal(modalOverlay);
        });

        // Close on outside click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                this.closeDonationModal(modalOverlay);
            }
        });

        // Process donation button
        const processBtn = modalOverlay.querySelector('#processDonation');
        processBtn.addEventListener('click', () => {
            this.processDonation(selectedAmount, customAmountInput.value, modalOverlay);
        });
    },

    /**
     * Process donation
     * @param {string} selectedAmount - Selected preset amount
     * @param {string} customAmount - Custom amount input value
     * @param {HTMLElement} modalOverlay - The modal overlay
     */
    processDonation(selectedAmount, customAmount, modalOverlay) {
        const amount = selectedAmount || customAmount;

        // Validations
        if (!amount) {
            if (window.Notifications) {
                window.Notifications.show('Por favor selecciona un monto predefinido o ingresa un monto personalizado.', 'error');
            }
            return;
        }

        if (amount <= 0) {
            if (window.Notifications) {
                window.Notifications.show('El monto debe ser mayor a $0.00.', 'error');
            }
            return;
        }

        if (amount < 1) {
            if (window.Notifications) {
                window.Notifications.show('El monto mínimo de donación es $1.00.', 'warning');
            }
            return;
        }

        if (amount > 10000) {
            if (window.Notifications) {
                window.Notifications.show('El monto máximo de donación es $10,000.00. Contactanos para donaciones mayores.', 'warning');
            }
            return;
        }

        if (customAmount && (isNaN(amount) || amount != customAmount)) {
            if (window.Notifications) {
                window.Notifications.show('Por favor ingresa un monto numérico válido.', 'error');
            }
            return;
        }

        // Process donation
        const processBtn = modalOverlay.querySelector('#processDonation');
        processBtn.disabled = true;
        processBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: var(--spacing-xs);"></i>Procesando...';

        // Show loading notification
        if (window.Notifications) {
            window.Notifications.showLoading('Procesando tu donación segura...', 0);
        }

        // Simulate processing (in production, this would integrate with Stripe/PayPal)
        setTimeout(() => {
            const randomResult = Math.random();

            if (randomResult > 0.8) {
                // Connection error
                if (window.Notifications) {
                    window.Notifications.update('Error de conexión. Verifica tu conexión a internet e intenta nuevamente.', 'error');
                }
                processBtn.disabled = false;
                processBtn.innerHTML = '<i class="fa-solid fa-lock" style="margin-right: var(--spacing-xs);"></i>Procesar Donación Segura';
            } else if (randomResult > 0.6) {
                // Card validation error
                if (window.Notifications) {
                    window.Notifications.update('No se pudo validar la información de pago. Por favor verifica tus datos e intenta nuevamente.', 'error');
                }
                processBtn.disabled = false;
                processBtn.innerHTML = '<i class="fa-solid fa-lock" style="margin-right: var(--spacing-xs);"></i>Procesar Donación Segura';
            } else if (randomResult > 0.1) {
                // Success
                if (window.Notifications) {
                    window.Notifications.update(`¡Donación completada exitosamente! Gracias por tu generoso apoyo de $${amount}. Tu contribución nos ayuda a mantener Apostol gratuito para toda la comunidad. 🙏✨`, 'success');
                }
                this.closeDonationModal(modalOverlay);

                // Show thank you notification
                setTimeout(() => {
                    if (window.Notifications) {
                        window.Notifications.show('Recibirás un email de confirmación con los detalles de tu donación. ¡Que Dios te bendiga! 🙏', 'info', 5000);
                    }
                }, 500);

                // Log successful donation (in production, this would be handled by payment processor)
                console.log(`Donación procesada exitosamente: $${amount}`);
            } else {
                // Unexpected error
                if (window.Notifications) {
                    window.Notifications.update('Ocurrió un error inesperado. Nuestro equipo ha sido notificado. Por favor intenta nuevamente en unos minutos.', 'error');
                }
                processBtn.disabled = false;
                processBtn.innerHTML = '<i class="fa-solid fa-lock" style="margin-right: var(--spacing-xs);"></i>Procesar Donación Segura';
            }
        }, 2500);
    },

    /**
     * Close donation modal
     * @param {HTMLElement} modalOverlay - The modal overlay to close
     */
    closeDonationModal(modalOverlay) {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modalOverlay.remove(), 300);
    },

    /**
     * Show benefits modal
     */
    showBenefitsModal() {
        const modalOverlay = document.createElement('div');
        modalOverlay.id = 'benefitsModal';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
            overflow-y: auto;
            padding: var(--spacing-lg) 0;
        `;

        modalOverlay.innerHTML = `
            <div style="
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 20px;
                padding: var(--spacing-xl);
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
                animation: slideUp 0.3s ease;
            ">
                <button id="closeBenefitsModal" style="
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
                    <div style="position: relative; display: inline-block; margin-bottom: var(--spacing-lg);">
                        <i class="fa-solid fa-gift" style="font-size: 4rem; color: #e91e63; filter: drop-shadow(0 2px 8px rgba(233, 30, 99, 0.3));"></i>
                        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 30px; height: 30px; background: radial-gradient(circle, rgba(233, 30, 99, 0.4) 0%, transparent 70%); border-radius: 50%; animation: pulse 2s ease-in-out infinite;"></div>
                    </div>
                    <h2 style="color: #1a1a1a; margin: 0 0 var(--spacing-sm) 0; font-weight: 700; font-size: 2rem;">Beneficios de Tu Donación</h2>
                    <p style="color: #555; margin: 0; line-height: 1.5;">Tu generosidad tiene un impacto eterno en la evangelización digital</p>
                </div>

                <div style="margin-bottom: var(--spacing-xl);">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-lg); margin-bottom: var(--spacing-xl);">
                        <div style="text-align: center; padding: var(--spacing-lg); background: rgba(233, 30, 99, 0.05); border-radius: 16px; border: 2px solid rgba(233, 30, 99, 0.1);">
                            <i class="fa-solid fa-users" style="font-size: 2.5rem; color: #e91e63; margin-bottom: var(--spacing-sm);"></i>
                            <h4 style="color: #1a1a1a; margin: 0 0 var(--spacing-xs) 0; font-weight: 600;">Comunidad</h4>
                            <p style="color: #666; margin: 0; font-size: var(--font-size-sm); line-height: 1.4;">
                                Ayudas a miles de católicos a fortalecer su fe diariamente
                            </p>
                        </div>
                        <div style="text-align: center; padding: var(--spacing-lg); background: rgba(102, 126, 234, 0.05); border-radius: 16px; border: 2px solid rgba(102, 126, 234, 0.1);">
                            <i class="fa-solid fa-globe" style="font-size: 2.5rem; color: #667eea; margin-bottom: var(--spacing-sm);"></i>
                            <h4 style="color: #1a1a1a; margin: 0 0 var(--spacing-xs) 0; font-weight: 600;">Alcance Global</h4>
                            <p style="color: #666; margin: 0; font-size: var(--font-size-sm); line-height: 1.4;">
                                Tu donación llega a católicos en todo el mundo
                            </p>
                        </div>
                    </div>

                    <div style="background: rgba(76, 175, 80, 0.05); border: 2px solid rgba(76, 175, 80, 0.1); border-radius: 16px; padding: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-lg) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-star" style="color: #4CAF50; margin-right: var(--spacing-sm);"></i>
                            Beneficios Espirituales
                        </h3>
                        <ul style="color: #555; padding-left: var(--spacing-lg); margin: 0;">
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong>Indulgencia espiritual:</strong> Tu donación es una obra de caridad que fortalece tu relación con Dios
                            </li>
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong>Bendición divina:</strong> Participas en la evangelización digital, una misión bendecida por la Iglesia
                            </li>
                            <li style="line-height: 1.5;">
                                <strong>Comunidad eterna:</strong> Ayudas a construir una comunidad espiritual duradera en el cielo
                            </li>
                        </ul>
                    </div>

                    <div style="background: rgba(255, 193, 7, 0.05); border: 2px solid rgba(255, 193, 7, 0.1); border-radius: 16px; padding: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-lg) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-heart" style="color: #FFC107; margin-right: var(--spacing-sm);"></i>
                            Impacto Práctico
                        </h3>
                        <ul style="color: #555; padding-left: var(--spacing-lg); margin: 0;">
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong>Desarrollo continuo:</strong> Nuevas funcionalidades y mejoras para la app
                            </li>
                            <li style="margin-bottom: var(--spacing-sm); line-height: 1.5;">
                                <strong>Contenido espiritual:</strong> Más oraciones, lecturas y recursos católicos
                            </li>
                            <li style="line-height: 1.5;">
                                <strong>Accesibilidad:</strong> Mantener la app gratuita para quienes más lo necesitan
                            </li>
                        </ul>
                    </div>

                    <div style="text-align: center; padding: var(--spacing-lg); background: rgba(233, 30, 99, 0.05); border-radius: 12px; border: 1px solid rgba(233, 30, 99, 0.1);">
                        <p style="font-style: italic; color: #666; margin: 0; font-size: var(--font-size-lg);">
                            <i class="fa-solid fa-quote-left" style="color: #e91e63; margin-right: var(--spacing-xs); opacity: 0.7;"></i>
                            "Dad, y se os dará; una medida buena, apretada, remecida y rebosando pondrán en vuestro regazo."
                            <i class="fa-solid fa-quote-right" style="color: #e91e63; margin-left: var(--spacing-xs); opacity: 0.7;"></i>
                        </p>
                        <small style="color: #888; margin-top: var(--spacing-xs); display: block;">Lucas 6:38</small>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modalOverlay);

        // Setup close button
        const closeBtn = modalOverlay.querySelector('#closeBenefitsModal');
        closeBtn.addEventListener('click', () => {
            this.closeDonationModal(modalOverlay);
        });

        // Close on outside click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                this.closeDonationModal(modalOverlay);
            }
        });
    },

    /**
     * Show FAQ modal
     */
    showFAQModal() {
        const modalOverlay = document.createElement('div');
        modalOverlay.id = 'faqModal';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
            overflow-y: auto;
            padding: var(--spacing-lg) 0;
        `;

        modalOverlay.innerHTML = `
            <div style="
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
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
                <button id="closeFAQModal" style="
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
                    <div style="position: relative; display: inline-block; margin-bottom: var(--spacing-lg);">
                        <i class="fa-solid fa-question-circle" style="font-size: 4rem; color: #2196F3; filter: drop-shadow(0 2px 8px rgba(33, 150, 243, 0.3));"></i>
                        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 30px; height: 30px; background: radial-gradient(circle, rgba(33, 150, 243, 0.4) 0%, transparent 70%); border-radius: 50%; animation: pulse 2s ease-in-out infinite;"></div>
                    </div>
                    <h2 style="color: #1a1a1a; margin: 0 0 var(--spacing-sm) 0; font-weight: 700; font-size: 2rem;">Preguntas Frecuentes</h2>
                    <p style="color: #555; margin: 0; line-height: 1.5;">Todo lo que necesitas saber sobre tus donaciones</p>
                </div>

                <div style="margin-bottom: var(--spacing-xl);">
                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-lock" style="color: #4CAF50; margin-right: var(--spacing-sm);"></i>
                            ¿Son seguras mis donaciones?
                        </h3>
                        <p style="color: #555; margin: 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            Absolutamente. Todas las donaciones son procesadas de forma segura a través de Stripe, el procesador de pagos más confiable del mundo. Tus datos están protegidos con encriptación de nivel bancario.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-hand-holding-dollar" style="color: #e91e63; margin-right: var(--spacing-sm);"></i>
                            ¿Cómo se usan mis donaciones?
                        </h3>
                        <p style="color: #555; margin: 0 0 var(--spacing-sm) 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            El 100% de las donaciones van directamente al desarrollo y mantenimiento de Apostol. Esto incluye:
                        </p>
                        <ul style="color: #555; padding-left: calc(var(--spacing-lg) + 20px); margin: 0;">
                            <li style="margin-bottom: var(--spacing-xs); line-height: 1.5;">Desarrollo de nuevas funcionalidades</li>
                            <li style="margin-bottom: var(--spacing-xs); line-height: 1.5;">Mantenimiento del servidor y hosting</li>
                            <li style="margin-bottom: var(--spacing-xs); line-height: 1.5;">Creación de contenido espiritual</li>
                            <li style="line-height: 1.5;">Mejora de la accesibilidad y usabilidad</li>
                        </ul>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-undo" style="color: #FF9800; margin-right: var(--spacing-sm);"></i>
                            ¿Puedo cancelar mi donación?
                        </h3>
                        <p style="color: #555; margin: 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            Las donaciones son procesadas inmediatamente y no pueden ser canceladas una vez completadas. Sin embargo, puedes contactarnos para futuras donaciones o soporte adicional.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-receipt" style="color: #9C27B0; margin-right: var(--spacing-sm);"></i>
                            ¿Recibiré un recibo de mi donación?
                        </h3>
                        <p style="color: #555; margin: 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            Sí, recibirás automáticamente un email de confirmación con los detalles de tu donación y un recibo oficial que puedes usar para fines fiscales o personales.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-globe" style="color: #2196F3; margin-right: var(--spacing-sm);"></i>
                            ¿Puedo donar desde cualquier país?
                        </h3>
                        <p style="color: #555; margin: 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            Actualmente aceptamos donaciones desde la mayoría de los países a través de Stripe. Si tu país no está soportado, puedes contactarnos para explorar opciones alternativas.
                        </p>
                    </div>

                    <div style="margin-bottom: var(--spacing-lg);">
                        <h3 style="color: #1a1a1a; margin: 0 0 var(--spacing-md) 0; font-weight: 600; display: flex; align-items: center;">
                            <i class="fa-solid fa-envelope" style="color: #FF5722; margin-right: var(--spacing-sm);"></i>
                            ¿Cómo puedo contactarlos para más preguntas?
                        </h3>
                        <p style="color: #555; margin: 0; line-height: 1.6; padding-left: calc(var(--spacing-sm) + 20px);">
                            Puedes contactarnos a través del email soporte@apostol.app o visitando nuestra sección "Acerca de" en el menú. Estamos aquí para ayudarte con cualquier pregunta sobre donaciones o el uso de la aplicación.
                        </p>
                    </div>
                </div>

                <div style="text-align: center; padding: var(--spacing-lg); background: rgba(102, 126, 234, 0.05); border-radius: 12px; border: 1px solid rgba(102, 126, 234, 0.1);">
                    <h4 style="color: #1a1a1a; margin: 0 0 var(--spacing-sm) 0; font-weight: 600;">¿Listo para donar?</h4>
                    <p style="color: #666; margin: 0 0 var(--spacing-md) 0; font-size: var(--font-size-sm);">
                        Tu generosidad hace posible que Apostol siga sirviendo a la comunidad católica
                    </p>
                    <button onclick="window.Donation.showDonationModal(); this.closest('#faqModal').remove();" style="
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        border: none;
                        padding: var(--spacing-sm) var(--spacing-lg);
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.2s ease;
                        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                    ">
                        <i class="fa-solid fa-heart" style="margin-right: var(--spacing-xs);"></i>
                        Donar Ahora
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modalOverlay);

        // Setup close button
        const closeBtn = modalOverlay.querySelector('#closeFAQModal');
        closeBtn.addEventListener('click', () => {
            this.closeDonationModal(modalOverlay);
        });

        // Close on outside click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                this.closeDonationModal(modalOverlay);
            }
        });
    },

    /**
     * Add donation-specific styles
     */
    addDonationStyles() {
        if (document.getElementById('donation-styles')) return;

        const style = document.createElement('style');
        style.id = 'donation-styles';
        style.textContent = `
            .donation-amount {
                padding: var(--spacing-md);
                border: 2px solid #e0e0e0;
                border-radius: 12px;
                background: #ffffff;
                cursor: pointer;
                transition: all 0.3s ease;
                text-align: center;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            .donation-amount:hover {
                border-color: #667eea;
                background: #f8f9ff;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
            }
            .donation-amount.active {
                border-color: #667eea;
                background: #e8f0ff;
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
            }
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
            @keyframes pulse {
                0%, 100% { opacity: 0.4; transform: scale(1); }
                50% { opacity: 0.8; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
};

// Export for use in other modules
window.Donation = Donation;

/**
 * PAGE CONTROLLER MODULE
 * Handles generic page functionality including search, filters, scroll, and card expansion.
 * Can be configured for different pages like Prayers, News, Lecturas, etc.
 */
class PageController {
    /**
     * @param {object} config - Configuration object for a specific page.
     */
    constructor(config) {
        this.config = config;
        this.page = document.getElementById(config.selectors.page);
        this.stickyHeader = document.getElementById(config.selectors.stickyHeader);
        this.searchInput = document.getElementById(config.selectors.searchInput);
        this.searchSection = document.getElementById(config.selectors.searchSection);
        this.searchToggleBtn = document.getElementById(config.selectors.searchToggleBtn);
        this.searchCloseBtn = document.getElementById(config.selectors.searchCloseBtn);
    }

    /**
     * Initialize all functionalities
     */
    init() {
        if (!this.page) return; // Don't run if the page element doesn't exist
        this.setupSearchFunctionality();
        this.setupCategoryFilters();
        this.setupScrollBehavior();
        this.setupCardFavorites(); // Setup favorite functionality for all cards
        if (this.config.features && this.config.features.cardExpansion) {
            this.setupCardExpansion();
        }
    }

    /**
     * Setup search functionality
     */
    setupSearchFunctionality() {
        if (this.searchToggleBtn) {
            this.searchToggleBtn.addEventListener('click', () => this.toggleSearchSection());
        }
        if (this.searchCloseBtn) {
            this.searchCloseBtn.addEventListener('click', () => this.closeSearchSection());
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => this.filterItems());
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.searchSection && this.searchSection.classList.contains('active')) {
                this.closeSearchSection();
            }
        });
        document.addEventListener('click', (e) => {
            if (this.searchSection && this.searchSection.classList.contains('active') &&
                !this.searchSection.contains(e.target) &&
                !this.searchToggleBtn.contains(e.target)) {
                this.closeSearchSection();
            }
        });
    }

    /**
     * Toggle search section
     */
    toggleSearchSection() {
        this.searchSection.classList.toggle('active');
        if (this.searchSection.classList.contains('active')) {
            setTimeout(() => {
                if (this.searchInput) this.searchInput.focus();
            }, 300);
        } else {
            if (this.searchInput) this.searchInput.value = '';
            this.filterItems();
        }
    }

    /**
     * Close search section
     */
    closeSearchSection() {
        this.searchSection.classList.remove('active');
        if (this.searchInput) this.searchInput.value = '';
        this.filterItems();
    }

    /**
     * Setup category filters
     */
    setupCategoryFilters() {
        const categoryPills = this.page.querySelectorAll(this.config.selectors.categoryPills);
        categoryPills.forEach(pill => {
            pill.addEventListener('click', () => {
                categoryPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                this.filterItems();
            });
        });
    }

    /**
     * Filter items by search text and active category
     */
    filterItems() {
        const searchTerm = this.searchInput ? this.searchInput.value.toLowerCase() : '';
        const activePill = this.page.querySelector(`${this.config.selectors.categoryPills}.active`);
        const activeCategory = activePill ? activePill.dataset[this.config.dataAttributes.category] : 'all';

        const cards = this.page.querySelectorAll(this.config.selectors.cards);

        cards.forEach(card => {
            const title = card.querySelector('h3, h4')?.textContent?.toLowerCase() || '';
            const content = card.querySelector('p')?.textContent?.toLowerCase() || '';
            const itemCategory = card.dataset[this.config.dataAttributes.category];

            const searchMatch = title.includes(searchTerm) || content.includes(searchTerm);
            const categoryMatch = activeCategory === 'all' || itemCategory === activeCategory;

            card.style.display = (searchMatch && categoryMatch) ? '' : 'none';
        });
    }

    /**
     * Setup scroll behavior for sticky header
     */
    setupScrollBehavior() {
        if (!this.stickyHeader) return;
        const handleScroll = () => {
            this.stickyHeader.classList.toggle('scrolled', this.page.scrollTop > 50);
        };
        this.page.addEventListener('scroll', handleScroll);

        const observer = new MutationObserver((mutations) => {
            if (this.page.classList.contains('active')) {
                setTimeout(() => handleScroll(), 50);
            }
        });
        observer.observe(this.page, { attributes: true, attributeFilter: ['class'] });
    }

    /**
     * Setup card expansion functionality
     */
    setupCardExpansion() {
        const cardContents = this.page.querySelectorAll(this.config.selectors.cardContent);
        cardContents.forEach(content => {
            content.addEventListener('click', (e) => {
                const card = e.currentTarget.closest(this.config.selectors.cards);
                if (card) {
                    card.classList.toggle('expanded');
                }
            });
        });
    }

    /**
     * Setup favorite toggle functionality for cards
     */
    setupCardFavorites() {
        const cards = this.page.querySelectorAll(this.config.selectors.cards);
        cards.forEach((card, index) => {
            const favoriteIcon = card.querySelector('.card-icon .fa-heart');
            if (favoriteIcon) {
                favoriteIcon.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleCardFavorite(index, card, favoriteIcon);
                });
            }
        });
    }

    /**
     * Toggle favorite status for a card
     * @param {number} index - Card index
     * @param {HTMLElement} cardElement - Card element
     * @param {HTMLElement} heartElement - Heart icon element
     */
    toggleCardFavorite(index, cardElement, heartElement) {
        // Initialize favorites array if it doesn't exist
        if (!this.favorites) {
            const cardsCount = this.page.querySelectorAll(this.config.selectors.cards).length;
            this.favorites = new Array(cardsCount).fill(false);
        }

        // Toggle favorite status
        this.favorites[index] = !this.favorites[index];
        const isFavorite = this.favorites[index];

        // Update visual state
        cardElement.classList.toggle('is-favorite', isFavorite);
        heartElement.classList.toggle('fa-solid', isFavorite);
        heartElement.classList.toggle('fa-regular', !isFavorite);

        // Add animation for new favorites
        if (isFavorite) {
            heartElement.classList.add('animate');
            heartElement.addEventListener('animationend', () => heartElement.classList.remove('animate'), { once: true });
        }
    }

    /**
     * Get favorites array
     */
    getFavorites() {
        return this.favorites || [];
    }

    /**
     * Set favorites array
     * @param {Array} favorites - Array of favorite states
     */
    setFavorites(favorites) {
        this.favorites = favorites;
    }
}

// Export for use in other modules
window.PageController = PageController;

// ===========================================
// FAVORITES CONTROLLER - Specialized Extension
// ===========================================

/**
 * FAVORITES CONTROLLER MODULE
 * Extends PageController to handle the specific structure of the favorites page,
 * which includes multiple sections with different content types.
 */
class FavoritesController extends PageController {
    /**
     * @param {object} config - Configuration object for the favorites page.
     */
    constructor(config) {
        // 'super(config)' llama al constructor de la clase padre (PageController)
        // para que configure las propiedades comunes (this.page, this.searchInput, etc.)
        super(config);
    }

    /**
     * Sobrescribimos el método init() del padre para añadir nuestra lógica específica.
     */
    init() {
        // Llamamos al init() del padre para que configure la búsqueda, el scroll, etc.
        super.init();

        // Añadimos la configuración que es única de los favoritos.
        this.setupFavoriteToggle();
    }

    /**
     * Setup favorite toggle functionality for favorites page (sections)
     */
    setupFavoriteToggle() {
        const cards = this.page.querySelectorAll('.favoritos-section .list-card, .favoritos-section .glassy');
        cards.forEach((card, index) => {
            const favoriteIcon = card.querySelector('.card-icon .fa-heart');
            if (favoriteIcon) {
                favoriteIcon.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleCardFavorite(index, card, favoriteIcon);
                });
            }
        });
    }

    /**
     * SOBRESCRITURA DEL MÉTODO DE FILTRADO.
     * Esta es la parte clave. En lugar de usar el filterItems genérico del PageController,
     * usamos esta versión personalizada que entiende de "secciones".
     */
    filterItems() {
        const searchTerm = this.searchInput ? this.searchInput.value.toLowerCase() : '';
        const activePill = this.page.querySelector(`${this.config.selectors.categoryPills}.active`);
        const activeCategory = activePill ? activePill.dataset[this.config.dataAttributes.category] : 'all';

        const sections = this.page.querySelectorAll('.favoritos-section');

        sections.forEach(section => {
            const sectionType = section.id.replace('favoritos-', '').replace('-section', '');
            const categoryMatch = activeCategory === 'all' || sectionType === activeCategory;

            let hasVisibleItemsInSection = false;

            if (categoryMatch) {
                const items = section.querySelectorAll('.list-card, .glassy');

                items.forEach(item => {
                    const title = item.querySelector('h3, h4')?.textContent?.toLowerCase() || '';
                    const content = item.querySelector('p')?.textContent?.toLowerCase() || '';
                    const searchMatch = title.includes(searchTerm) || content.includes(searchTerm);

                    if (searchMatch) {
                        item.style.display = '';
                        hasVisibleItemsInSection = true;
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Oculta la sección si no tiene items visibles que coincidan con la búsqueda
                section.style.display = hasVisibleItemsInSection ? '' : 'none';
            } else {
                // Oculta la sección si no coincide con la categoría del filtro
                section.style.display = 'none';
            }
        });
    }

    /**
     * Lógica específica para el toggle de favoritos.
     * La movemos aquí para mantener todo organizado.
     */
    setupFavoriteToggle() {
        // Usamos 'this.page' para asegurarnos de que solo buscamos íconos en la página de favoritos.
        const favoriteIcons = this.page.querySelectorAll('.card-icon');
        favoriteIcons.forEach(icon => {
            icon.addEventListener('click', this.toggleFavorite.bind(this));
        });
    }

    /**
     * Toggle favorite status for an item
     * @param {Event} event - Click event
     */
    toggleFavorite(event) {
        event.stopPropagation();
        const icon = event.currentTarget.querySelector('.fa-heart');
        if (!icon) return;

        const isFavorited = icon.classList.contains('fa-solid');

        if (isFavorited) {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
        } else {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
            icon.classList.add('animate');
            icon.addEventListener('animationend', () => icon.classList.remove('animate'), { once: true });
        }
    }
}

// Export the specialized controller
window.FavoritesController = FavoritesController;

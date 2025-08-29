/**
 * LECTURAS MODULE
 * Handles lecturas page functionality using the generic PageController
 */

// Configuration for the lecturas page
const lecturasConfig = {
    selectors: {
        page: 'page-lecturas',
        stickyHeader: 'lecturasStickyHeader',
        searchInput: 'lecturas-search-input',
        searchSection: 'lecturasSearchSection',
        searchToggleBtn: 'lecturasSearchToggleBtn',
        searchCloseBtn: 'lecturasSearchCloseBtn',
        categoryPills: '.category-pill',
        cards: '#lecturas-list .content-card',
        cardContent: '.card-content'
    },
    dataAttributes: {
        category: 'readingType' // Corresponde a `data-readingType` en las tarjetas
    },
    features: {
        cardExpansion: false // Lecturas no tiene expansión de tarjetas
    }
};

// Create lecturas page controller instance
const Lecturas = {
    /**
     * Initialize lecturas module
     */
    init() {
        if (typeof PageController !== 'undefined') {
            this.controller = new PageController(lecturasConfig);
            this.controller.init();
        } else {
            console.error('PageController not loaded. Make sure to include PageController.js before lecturas.js');
        }
    }
};

// Export for use in other modules
window.Lecturas = Lecturas;

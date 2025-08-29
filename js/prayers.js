/**
 * PRAYERS MODULE
 * Handles prayers page functionality using the generic PageController
 */

// Configuration for the prayers page
const prayersConfig = {
    selectors: {
        page: 'page-oraciones',
        stickyHeader: 'prayersStickyHeader',
        searchInput: 'prayer-search-input',
        searchSection: 'prayersSearchSection',
        searchToggleBtn: 'searchToggleBtn',
        searchCloseBtn: 'searchCloseBtn',
        categoryPills: '.category-pill',
        cards: '#prayers-list .list-card',
        cardContent: '.card-content'
    },
    dataAttributes: {
        category: 'prayerType' // Corresponde a `data-prayerType` en las tarjetas
    },
    features: {
        cardExpansion: true
    }
};

// Create prayers page controller instance
const Prayers = {
    /**
     * Initialize prayers module
     */
    init() {
        if (typeof PageController !== 'undefined') {
            this.controller = new PageController(prayersConfig);
            this.controller.init();
        } else {
            console.error('PageController not loaded. Make sure to include PageController.js before prayers.js');
        }
    }
};

// Export for use in other modules
window.Prayers = Prayers;

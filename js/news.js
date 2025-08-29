/**
 * NEWS MODULE
 * Handles news page functionality using the generic PageController
 */

// Configuration for the news page
const newsConfig = {
    selectors: {
        page: 'page-noticias',
        stickyHeader: 'noticiasStickyHeader',
        searchInput: 'noticias-search-input',
        searchSection: 'noticiasSearchSection',
        searchToggleBtn: 'noticiasSearchToggleBtn',
        searchCloseBtn: 'noticiasSearchCloseBtn',
        categoryPills: '.category-pill',
        cards: '#news-list .list-card',
        cardContent: '.card-content'
    },
    dataAttributes: {
        category: 'source' // Corresponde a `data-source` en las tarjetas
    },
    features: {
        cardExpansion: true
    }
};

// Create news page controller instance
const News = {
    /**
     * Initialize news module
     */
    init() {
        if (typeof PageController !== 'undefined') {
            this.controller = new PageController(newsConfig);
            this.controller.init();
        } else {
            console.error('PageController not loaded. Make sure to include PageController.js before news.js');
        }
    }
};

// Export for use in other modules
window.News = News;

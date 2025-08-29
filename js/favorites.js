/**
 * FAVORITES MODULE
 * Handles favorites page functionality using the specialized FavoritesController.
 */

// Configuration for the favorites page
const favoritesConfig = {
    selectors: {
        page: 'page-favoritos',
        stickyHeader: 'favoritosStickyHeader',
        searchInput: 'favoritos-search-input',
        searchSection: 'favoritosSearchSection',
        searchToggleBtn: 'favoritosSearchToggleBtn',
        searchCloseBtn: 'favoritosSearchCloseBtn',
        categoryPills: '.category-pill',
        // Nota: ya no necesitamos 'cards' o 'cardContent' aquí porque el FavoritesController
        // los busca de forma más específica para manejar las secciones múltiples.
    },
    dataAttributes: {
        category: 'favoriteType'
    },
    features: {
        cardExpansion: true
    }
};

const Favorites = {
    /**
     * Initialize favorites module
     */
    init() {
        // Asegúrate de que FavoritesController esté cargado.
        if (typeof FavoritesController !== 'undefined') {
            // ¡Aquí está la magia! Creamos una instancia del controlador especializado.
            this.controller = new FavoritesController(favoritesConfig);
            this.controller.init();
        } else {
            console.error('FavoritesController not loaded. Make sure to include PageController.js before favorites.js');
        }
    },

    /**
     * Render favorites page content
     */
    renderFavoritesPage() {
        // This would render the favorites page content based on saved favorites
        console.log('Rendering favorites page');
    }
};

// Export for use in other modules
window.Favorites = Favorites;

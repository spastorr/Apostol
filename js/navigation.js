/**
 * NAVIGATION MODULE
 * Handles page switching and navigation functionality
 */

const Navigation = {
    /**
     * Initialize navigation system
     */
    init() {
        const navItems = document.querySelectorAll('.nav-item');
        const pages = document.querySelectorAll('.page-content');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchPage(item.getAttribute('data-target'));
            });
        });

        // Expose switchPage globally for other modules
        window.switchPage = this.switchPage.bind(this);
    },

    /**
     * Switch to a specific page
     * @param {string} targetId - The ID of the page to switch to
     * @param {object} params - Additional parameters for the page
     */
    switchPage(targetId, params = {}) {
        const pages = document.querySelectorAll('.page-content');
        const navItems = document.querySelectorAll('.nav-item');

        // Remove active class from all pages and nav items
        pages.forEach(page => page.classList.remove('active'));
        navItems.forEach(item => item.classList.remove('active'));

        const targetPage = document.getElementById(targetId);
        const targetNavItem = document.querySelector(`.nav-item[data-target="${targetId}"]`);

        if (targetPage && targetNavItem) {
            targetPage.classList.add('active');
            targetNavItem.classList.add('active');
            const newColor = targetPage.dataset.color || 'var(--bg-inicio)';
            document.body.style.background = newColor;

            // Handle specific page initialization
            if (targetId === 'favoritos' && window.Favorites) {
                window.Favorites.renderFavoritesPage();
            }
            if (targetId === 'examen' && window.Examen) {
                if (params.reviewSavedIndex !== undefined) {
                    window.Examen.viewSavedExamen(params.reviewSavedIndex);
                } else if (params.startNewIndex !== undefined) {
                    window.Examen.startExamen(params.startNewIndex);
                } else {
                    window.Examen.showExamenMainView();
                }
            }
        }
    },

    /**
     * Set initial page based on current active page
     */
    setInitialPage() {
        const initialPage = document.querySelector('.page-content.active');
        if (initialPage) {
            document.body.style.background = initialPage.dataset.color;
        }
    }
};

// Export for use in other modules
window.Navigation = Navigation;

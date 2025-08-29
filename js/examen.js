/**
 * EXAMEN MODULE
 * Handles examen de conciencia functionality including saved exams, new exams, and interactive views
 */

const Examen = {
    /**
     * Initialize examen module
     */
    init() {
        this.examenFavorites = new Array(examenData.categories.length).fill(false);
        this.examenMainView = document.getElementById('examen-main-view');
        this.newSelectionView = document.getElementById('examen-new-selection-view');
        this.interactiveView = document.getElementById('examen-interactive-view');
        this.savedExamsContainer = document.getElementById('saved-exams-list');
        this.categoryListContainer = document.getElementById('examen-category-list');
        this.interactiveContentContainer = document.getElementById('examen-interactive-content');
        this.examenActiveTitle = document.getElementById('examen-active-title');

        this.setupEventListeners();
        this.showExamenMainView();
    },

    /**
     * Setup event listeners for examen functionality
     */
    setupEventListeners() {
        const startNewExamBtn = document.getElementById('start-new-exam-btn');
        const backToMainBtn = document.getElementById('back-to-main-examen-btn');

        if (startNewExamBtn) {
            startNewExamBtn.addEventListener('click', () => this.showNewExamSelection());
        }

        if (backToMainBtn) {
            backToMainBtn.addEventListener('click', () => this.showExamenMainView());
        }
    },

    /**
     * Show main examen view
     */
    showExamenMainView() {
        this.renderExamenHomePage();
        this.newSelectionView.classList.remove('active');
        this.interactiveView.classList.remove('active');
        this.examenMainView.classList.add('active');
    },

    /**
     * Show new exam selection view
     */
    showNewExamSelection() {
        this.renderNewExamGuides();
        this.examenMainView.classList.remove('active');
        this.interactiveView.classList.remove('active');
        this.newSelectionView.classList.add('active');
    },

    /**
     * Render the main examen home page with saved exams
     */
    renderExamenHomePage() {
        this.savedExamsContainer.innerHTML = '';
        if (savedExams.length === 0) {
            this.savedExamsContainer.innerHTML = `<p style="text-align: center; color: var(--color-secondary);">No tienes exámenes guardados.</p>`;
        } else {
            savedExams.forEach((exam, index) => {
                const category = examenData.categories[exam.categoryIndex];
                const total = exam.completed.length + exam.notCompleted.length;
                const card = document.createElement('div');
                card.className = `glassy examen-card`;
                card.innerHTML = `<h4>${category.title}</h4><p>${exam.date} - ${total} preguntas respondidas</p>`;
                card.addEventListener('click', () => this.viewSavedExamen(index));
                this.savedExamsContainer.appendChild(card);
            });
        }
    },

    /**
     * Render the new exam guides selection
     */
    renderNewExamGuides() {
        this.categoryListContainer.innerHTML = '';
        examenData.categories.forEach((category, index) => {
            const isFavorite = this.examenFavorites[index];
            const card = document.createElement('div');
            card.className = `glassy examen-category-card ${isFavorite ? 'is-favorite' : ''}`;
            card.innerHTML = `<div class="card-icon"><i class="fa-heart ${isFavorite ? 'fa-solid' : 'fa-regular'}"></i></div><h4>${category.title}</h4><p>Una guía para ${category.title.toLowerCase()}.</p>`;
            card.addEventListener('click', () => this.startExamen(index));
            const heart = card.querySelector('.card-icon');
            heart.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleExamenFavorite(index, card, heart.querySelector('.fa-heart'));
            });
            this.categoryListContainer.appendChild(card);
        });
    },

    /**
     * Toggle favorite status for examen category
     * @param {number} index - Category index
     * @param {HTMLElement} cardElement - Card element
     * @param {HTMLElement} heartElement - Heart icon element
     */
    toggleExamenFavorite(index, cardElement, heartElement) {
        this.examenFavorites[index] = !this.examenFavorites[index];
        const isFavorite = this.examenFavorites[index];
        cardElement.classList.toggle('is-favorite', isFavorite);
        heartElement.classList.toggle('fa-solid', isFavorite);
        heartElement.classList.toggle('fa-regular', !isFavorite);
        if(isFavorite) {
            heartElement.classList.add('animate');
            heartElement.addEventListener('animationend', () => heartElement.classList.remove('animate'), { once: true });
        }
    },

    /**
     * Start a new examen
     * @param {number} categoryIndex - Index of the category to start
     */
    startExamen(categoryIndex) {
        this.renderInteractiveView(categoryIndex, 'new');
    },

    /**
     * View a saved examen
     * @param {number} savedExamIndex - Index of the saved exam
     */
    viewSavedExamen(savedExamIndex) {
        const exam = savedExams[savedExamIndex];
        this.renderInteractiveView(exam.categoryIndex, 'review', exam);
    },

    /**
     * Render the interactive examen view
     * @param {number} categoryIndex - Category index
     * @param {string} mode - 'new' or 'review'
     * @param {object} savedData - Saved exam data for review mode
     */
    renderInteractiveView(categoryIndex, mode = 'new', savedData = {}) {
        const category = examenData.categories[categoryIndex];
        this.examenActiveTitle.innerHTML = `<h2>${category.title}</h2><p>${mode === 'review' ? 'Revisando examen de: ' + savedData.date : 'Responde cada punto de reflexión.'}</p>`;
        this.interactiveContentContainer.innerHTML = '';
        let allQuestions = category.sections.flatMap(s => s.questions);

        // Create progress element
        const progressElement = document.createElement('div');
        progressElement.className = 'glassy examen-progress';
        progressElement.innerHTML = `<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;"><span style="font-weight: 600;">Progreso</span><span class="examen-progress-text">0/${allQuestions.length} respondido</span></div><div class="progress-bar-bg"><div class="progress-bar-fill"></div></div><div class="completion-prompt"><span>¡Examen Completado!</span><button class="save-button">Guardar Resultados</button></div>`;
        this.interactiveContentContainer.appendChild(progressElement);

        if (mode === 'new') {
            progressElement.querySelector('.save-button').addEventListener('click', () => this.saveCurrentExamen(categoryIndex));
        } else {
            progressElement.querySelector('.completion-prompt').innerHTML = `<span>Examen del ${savedData.date}</span>`;
        }

        let questionIndex = 0;
        category.sections.forEach(section => {
            const sectionTitle = document.createElement('h3');
            sectionTitle.className = 'examen-section-title';
            sectionTitle.textContent = section.title;
            this.interactiveContentContainer.appendChild(sectionTitle);

            const sectionCard = document.createElement('div');
            sectionCard.className = 'glassy';
            section.questions.forEach(questionText => {
                const item = document.createElement('div');
                item.className = 'examen-item';
                item.dataset.index = questionIndex;
                item.innerHTML = `<div class="item-actions"><div class="action-icon check-icon" data-action="check"><i class="fa-solid fa-check"></i></div><div class="action-icon x-icon" data-action="x"><i class="fa-solid fa-times"></i></div></div><p>${questionText}</p>`;

                if (mode === 'new') {
                    item.querySelectorAll('.action-icon').forEach(icon =>
                        icon.addEventListener('click', (e) => this.handleActionClick(e))
                    );
                } else {
                    if (savedData.completed.includes(questionIndex)) item.classList.add('completed');
                    if (savedData.notCompleted.includes(questionIndex)) item.classList.add('not-completed');
                }
                sectionCard.appendChild(item);
                questionIndex++;
            });
            this.interactiveContentContainer.appendChild(sectionCard);
        });

        // Create back button
        const backButton = document.createElement('button');
        backButton.className = 'action-button';
        backButton.textContent = '‹ Volver';
        backButton.addEventListener('click', () => this.showExamenMainView());
        this.interactiveContentContainer.appendChild(backButton);

        if (mode === 'new') {
            const resetButton = document.createElement('button');
            resetButton.className = 'action-button';
            resetButton.textContent = 'Reiniciar Examen';
            resetButton.addEventListener('click', () => {
                this.interactiveView.querySelectorAll('.examen-item').forEach(item =>
                    item.classList.remove('completed', 'not-completed')
                );
                this.updateExamenProgress();
            });
            this.interactiveContentContainer.appendChild(resetButton);
        }

        this.updateExamenProgress();
        this.examenMainView.classList.remove('active');
        this.newSelectionView.classList.remove('active');
        this.interactiveView.classList.add('active');
    },

    /**
     * Save current examen results
     * @param {number} categoryIndex - Category index
     */
    saveCurrentExamen(categoryIndex) {
        const completed = Array.from(this.interactiveView.querySelectorAll('.examen-item.completed')).map(item =>
            parseInt(item.dataset.index)
        );
        const notCompleted = Array.from(this.interactiveView.querySelectorAll('.examen-item.not-completed')).map(item =>
            parseInt(item.dataset.index)
        );
        const newExam = {
            categoryIndex,
            date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
            completed,
            notCompleted
        };
        savedExams.unshift(newExam);

        // Show success notification using the app's notification system
        if (window.Notifications) {
            window.Notifications.show(
                '¡Examen guardado exitosamente! Tus respuestas han sido almacenadas y puedes revisarlas en cualquier momento.',
                'success',
                4000
            );
        }

        this.showExamenMainView();
    },

    /**
     * Handle action click on examen items
     * @param {Event} event - Click event
     */
    handleActionClick(event) {
        event.stopPropagation();
        const icon = event.currentTarget;
        const item = icon.closest('.examen-item');
        const action = icon.dataset.action;

        const wasCompleted = item.classList.contains('completed');
        const wasNotCompleted = item.classList.contains('not-completed');

        item.classList.remove('completed', 'not-completed');

        if (action === 'check' && !wasCompleted) item.classList.add('completed');
        else if (action === 'x' && !wasNotCompleted) item.classList.add('not-completed');

        this.updateExamenProgress();
    },

    /**
     * Update examen progress display
     */
    updateExamenProgress() {
        const allItems = this.interactiveView.querySelectorAll('.examen-item');
        if (allItems.length === 0) return;

        const answeredItems = this.interactiveView.querySelectorAll('.examen-item.completed, .examen-item.not-completed');
        const progressBarFill = this.interactiveView.querySelector('.progress-bar-fill');
        const progressContainer = this.interactiveView.querySelector('.examen-progress');
        const progressText = this.interactiveView.querySelector('.examen-progress-text');

        const percentage = (answeredItems.length / allItems.length) * 100;
        progressBarFill.style.width = percentage + '%';
        progressText.textContent = `${answeredItems.length}/${allItems.length} respondido`;

        if (percentage === 100) {
            progressContainer.classList.add('is-complete');
        } else {
            progressContainer.classList.remove('is-complete');
        }
    }
};

// Export for use in other modules
window.Examen = Examen;

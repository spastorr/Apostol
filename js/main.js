/**
 * MAIN APPLICATION FILE
 * Initializes all modules and handles application startup
 */

// Data for examen de conciencia
const examenData = {
    "categories": [
        {
            "title": "Para Todos",
            "sections": [
                {
                    "title": "En mi relación con Dios",
                    "questions": [
                        "¿He asistido fielmente a misa los domingos y en días santos?",
                        "¿He usado el nombre del Señor de forma respetuosa?",
                        "¿He hecho un esfuerzo suficiente por rezar todos los días?",
                        "¿He recibido la Sagrada Comunión en estado de gracia?",
                        "¿He confiado en la misericordia de Dios?"
                    ]
                },
                {
                    "title": "En mi relación con los demás",
                    "questions": [
                        "¿He evitado difundir mentiras o chismes?",
                        "¿He evitado juzgar a otros y desearles mal?",
                        "¿He perdonado a quienes me han ofendido?",
                        "¿He ayudado a quienes necesitan apoyo?",
                        "¿He mostrado respeto a mis padres y mayores?"
                    ]
                },
                {
                    "title": "En mi relación conmigo mismo",
                    "questions": [
                        "¿He sido responsable en mis tareas y obligaciones?",
                        "¿He respetado mi cuerpo como templo del Espíritu Santo?",
                        "¿He evitado abusar del alcohol u otras sustancias?",
                        "¿He controlado mis pensamientos, resistiendo los que son malos?",
                        "¿He usado los medios de entretenimiento sabiamente?"
                    ]
                }
            ]
        },
        {
            "title": "Para Niños",
            "sections": [
                {
                    "title": "Con Dios",
                    "questions": [
                        "¿He rezado al despertarme y antes de dormir?",
                        "¿He agradecido a Dios por la comida?"
                    ]
                },
                {
                    "title": "Con los Demás",
                    "questions": [
                        "¿He sido obediente y respetuoso con mis padres?",
                        "¿He evitado mentir o engañar?",
                        "¿He sido cariñoso con mi familia?"
                    ]
                }
            ]
        },
        {
            "title": "Para Jóvenes",
            "sections": [
                {
                    "title": "Con Dios",
                    "questions": [
                        "¿He ido a misa los domingos con buena actitud?",
                        "¿He rezado todos los días?",
                        "¿He leído la Biblia?"
                    ]
                },
                {
                    "title": "Con los Demás",
                    "questions": [
                        "¿He evitado ser rebelde o irrespetuoso con mis padres y maestros?",
                        "¿He evitado alimentar rencores?",
                        "¿He evitado mirar a otros con lujuria?"
                    ]
                }
            ]
        }
    ]
};

// Simulated saved data
let savedExams = [
    { categoryIndex: 0, date: "28 de Agosto, 2025", completed: [0, 1, 4, 5, 7, 8, 10, 11, 13, 14], notCompleted: [2, 3, 6, 9, 12] },
    { categoryIndex: 2, date: "25 de Agosto, 2025", completed: [0, 1, 2, 4, 5], notCompleted: [3] },
    { categoryIndex: 1, date: "22 de Agosto, 2025", completed: [0, 1, 2, 3, 4], notCompleted: [] }
];

// Global variables for favorites
let examenFavorites = [false, false, false]; // Array to track favorite categories

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

/**
 * Main application initialization function
 */
function initializeApp() {
    console.log('Initializing Apostol application...');

    // Initialize all modules in order
    Navigation.init();
    Favorites.init();
    Lecturas.init();
    Prayers.init();
    Examen.init();
    News.init();
    Theme.init();
    Donation.init();
    Auth.init();

    // Initialize notification system
    if (window.Notifications) {
        window.Notifications.showWelcomeNotification();
        window.Notifications.showDonationReminder();
    }

    // Make global functions available
    window.showNotification = window.Notifications ? window.Notifications.show.bind(window.Notifications) : console.log;
    window.logout = typeof window.Auth !== 'undefined' ? window.Auth.logout.bind(window.Auth) : () => console.log('Auth module not available');

    // Set initial page
    Navigation.setInitialPage();

    console.log('Apostol application initialized successfully!');
}

// ===========================================
// DEVELOPMENT SHORTCUTS & ACCESSIBILITY
// ===========================================

// Development testing shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl + Shift + N: Demo of all notifications
    if (e.ctrlKey && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        if (window.Notifications) {
            demoNotifications();
        }
    }
    // Ctrl + Shift + L: Demo of loading notification
    if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        e.preventDefault();
        if (window.Notifications) {
            demoLoadingNotification();
        }
    }
});

// Demo functions for testing
function demoNotifications() {
    const types = ['success', 'error', 'warning', 'info'];
    const messages = [
        '¡Operación completada exitosamente!',
        'Ha ocurrido un error inesperado',
        'Advertencia: acción requiere confirmación',
        'Información importante para el usuario'
    ];

    types.forEach((type, index) => {
        setTimeout(() => {
            window.Notifications.show(messages[index], type, 3000);
        }, index * 1000);
    });
}

function demoLoadingNotification() {
    window.Notifications.showLoading('Cargando datos...', 0);

    setTimeout(() => {
        window.Notifications.update('Datos cargados exitosamente', 'success');
        setTimeout(() => {
            window.Notifications.show('¡Todo listo para continuar!', 'info', 2000);
        }, 1000);
    }, 2000);
}

// Expose examen data globally for other modules
window.examenData = examenData;
window.savedExams = savedExams;
window.examenFavorites = examenFavorites;

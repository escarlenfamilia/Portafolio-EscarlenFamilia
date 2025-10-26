document.addEventListener('DOMContentLoaded', () => {
    // 1. Toggle Dark Mode
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const icon = darkModeToggle.querySelector('i');
    const storageKey = 'theme';
    const darkClass = 'dark';
    const moonIcon = 'fa-moon';
    const sunIcon = 'fa-sun';

    // Función para aplicar el tema
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add(darkClass);
            icon.classList.remove(moonIcon);
            icon.classList.add(sunIcon);
            localStorage.setItem(storageKey, 'dark');
        } else {
            body.classList.remove(darkClass);
            icon.classList.remove(sunIcon);
            icon.classList.add(moonIcon);
            localStorage.setItem(storageKey, 'light');
        }
    };

    // Auto-detección: 
    // 1. Prioriza LocalStorage
    // 2. Si no hay LS, usa prefers-color-scheme
    const currentTheme = localStorage.getItem(storageKey);
    if (currentTheme) {
        applyTheme(currentTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark');
    } else {
        applyTheme('light');
    }

    // Listener para el toggle
    darkModeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains(darkClass) ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    // 2. Smooth Scroll para Navbar Links
    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Solo para enlaces internos (que empiezan con #)
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // El scrollIntoView es más compatible con el offset de fixed-top navbar
                    const navbarHeight = document.getElementById('main-navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 3. Formulario de Contacto (Simulación de Envío)
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (contactForm.checkValidity()) {
            // Simular envío
            alert("¡Mensaje enviado! 📧 Gracias por contactar a Juan Pérez.");
            contactForm.reset();
            
            // Remover clases de validación después del reset
            contactForm.classList.remove('was-validated');
        } else {
            // Mostrar los estilos de validación de Bootstrap
            contactForm.classList.add('was-validated');
        }
    });

    // 4. Animación de Entrada para Homepage (Solo si se requiere una alternativa a Bootstrap)
    // El HTML ya incluye clases de animate__animated para una implementación simple.
    // Si se necesita un control más fino, se puede usar Intersection Observer API aquí.

});




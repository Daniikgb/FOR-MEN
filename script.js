document.addEventListener('DOMContentLoaded', () => {

    /* --- Navigation Scrolled State & Glassmorphism --- */
    const navbar = document.getElementById('navbar');
    const logoImg = document.querySelector('.logo img');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Mobile Menu Toggle --- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');

        // Prevent body scroll when menu is open
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            // Force solid background if opened at top
            navbar.style.backgroundColor = "var(--color-white)";
            logoImg.style.filter = "none";
        } else {
            document.body.style.overflow = '';
            if (window.scrollY <= 50) {
                navbar.style.backgroundColor = "transparent";
                logoImg.style.filter = "brightness(0) invert(1)";
            }
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';

            if (window.scrollY <= 50) {
                navbar.style.backgroundColor = "transparent";
                logoImg.style.filter = "brightness(0) invert(1)";
            }
        });
    });

    /* --- Scroll Reveal Animations with Staggering --- */
    const revealElements = document.querySelectorAll('.reveal');

    // Add staggered delays dynamically based on DOM order within parents
    const grids = document.querySelectorAll('.collections-grid, .products-grid, .lookbook-gallery');
    grids.forEach(grid => {
        // Only select direct reveals to stagger
        const children = Array.from(grid.children).filter(child => child.classList.contains('reveal'));
        children.forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.15}s`;
        });
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger earlier for smoother feel
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

});

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const htmlElement = document.documentElement;
    const navbar = document.querySelector('.navbar');

    // Function to update Navbar style based on current theme and scroll
    const updateNavbar = () => {
        const theme = htmlElement.getAttribute('data-theme');
        let scrollBg, defaultBg, boxShadow;

        if (theme === 'light') {
            scrollBg = 'rgba(255, 255, 255, 0.95)';
            defaultBg = 'rgba(255, 255, 255, 0.9)'; // More opaque in light mode
            boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
        } else {
            scrollBg = 'rgba(15, 23, 42, 0.95)';
            defaultBg = 'rgba(15, 23, 42, 0.9)'; // More opaque dark
            boxShadow = '0 10px 30px -10px rgba(0,0,0,0.3)';
        }

        if (window.scrollY > 50) {
            navbar.style.background = scrollBg;
            navbar.style.boxShadow = boxShadow;
        } else {
            navbar.style.background = defaultBg;
            navbar.style.boxShadow = 'none';
        }
    };

    // Check for saved user preference
    const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : 'dark'; // Default to dark if null

    // Apply initial theme
    if (currentTheme) {
        htmlElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            themeIcon.classList.remove('fa-sun'); // If light, show Moon (to go dark)
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon'); // If dark, show Sun (to go light)
            themeIcon.classList.add('fa-sun');
        }
    }

    // Initial navbar update
    updateNavbar();

    themeToggleBtn.addEventListener('click', () => {
        let theme = htmlElement.getAttribute('data-theme');

        // Logic: If currently Dark -> Switch to Light.
        // If attribute is missing or 'dark', we are in dark mode.
        if (theme === 'light') {
            // Switch to DARK
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun'); // Show Sun in Dark Mode
            localStorage.setItem('theme', 'dark');
        } else {
            // Switch to LIGHT
            htmlElement.setAttribute('data-theme', 'light');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon'); // Show Moon in Light Mode
            localStorage.setItem('theme', 'light');
        }

        // Immediately update navbar to match new theme
        updateNavbar();
    });

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.section, .card, .timeline-item, .skill-category');

    // Add reveal class to all target elements initially
    revealElements.forEach(element => {
        element.classList.add('reveal');
    });

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Typing Effect for Hero Title
    const titleElement = document.querySelector('.title');
    const originalText = titleElement.innerText;
    titleElement.innerText = '';

    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            titleElement.innerText += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };

    // Start typing effect after a slight delay
    setTimeout(typeWriter, 1000);

    // Navbar Glass Effect on Scroll
    window.addEventListener('scroll', updateNavbar);
});

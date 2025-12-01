document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');

            // Animate hamburger
            const spans = this.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                // Reset hamburger
                const spans = mobileBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
        }
    });

    // Highlight active link based on current page
    const currentPath = window.location.pathname.split('/').pop();
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Scroll Animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .menu-item, .partner-card, .blog-card');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        // Add base reveal class to grid items if not present
        if (el.classList.contains('menu-item') || el.classList.contains('partner-card') || el.classList.contains('blog-card')) {
            el.classList.add('reveal');
        }
        revealObserver.observe(el);
    });

    // Hero & Page Header Blur Effect on Scroll
    const hero = document.querySelector('.hero');
    const pageHeader = document.querySelector('.page-header');

    if (hero || pageHeader) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            let blurAmount = Math.min(scrollPosition / (windowHeight * 0.5) * 10, 10);

            if (hero) {
                hero.style.setProperty('--hero-blur', `${blurAmount}px`);
            }
            if (pageHeader) {
                pageHeader.style.setProperty('--header-blur', `${blurAmount}px`);
            }
        });
    }

    // Section Parallax Effect (Overlap)
    const highlightsSection = document.querySelector('.highlights-section');
    const contactSection = document.querySelector('.section-sticky-compact');

    if (highlightsSection || contactSection) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;

            // Parallax for Highlights Section (Beige)
            if (highlightsSection) {
                const highlightsRect = highlightsSection.getBoundingClientRect();
                if (highlightsRect.top < windowHeight) {
                    const overlap = (windowHeight - highlightsRect.top) * 0.15;
                    const maxOverlap = windowHeight * 0.1;
                    const translation = Math.min(overlap, maxOverlap);
                    highlightsSection.style.transform = `translateY(-${translation}px)`;
                }
            }

            // Parallax for Contact Section (Brown)
            if (contactSection) {
                const contactRect = contactSection.getBoundingClientRect();
                if (contactRect.top < windowHeight) {
                    const overlap = (windowHeight - contactRect.top) * 0.15;
                    const maxOverlap = windowHeight * 0.1;
                    const translation = Math.min(overlap, maxOverlap);
                    contactSection.style.transform = `translateY(-${translation}px)`;
                }
            }
        });
    }
    // Read More Toggle for Partner Cards
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const desc = this.previousElementSibling;
            desc.classList.toggle('expanded');
            if (desc.classList.contains('expanded')) {
                this.textContent = 'Weniger anzeigen';
            } else {
                this.textContent = 'Mehr anzeigen';
            }
        });
    });
});

// ============================================
// PREMIUM PORTFOLIO - ADVANCED SCROLL EFFECTS
// ============================================

// ============================================
// SCROLL PROGRESS BAR
// ============================================

function createScrollProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.classList.add('scroll-progress');
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// ============================================
// ADVANCED SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    // Select all elements with animation classes
    const animatedElements = document.querySelectorAll(`
        .slide-up, .slide-down, .slide-left, .slide-right,
        .fade-in, .scale-in, .rotate-in, .blur-in,
        .clip-reveal, .text-reveal
    `);

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve after animation
                // observer.unobserve(entry.target);
            } else {
                // Re-animate when scrolling back
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// AUTO-APPLY SCROLL ANIMATIONS TO ELEMENTS
// ============================================

function autoApplyScrollAnimations() {
    // Apply slide-up to feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.classList.add('slide-up', `stagger-${(index % 6) + 1}`);
    });

    // Apply slide-up to project cards
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.classList.add('scale-in', `stagger-${(index % 6) + 1}`);
    });

    // Apply slide-right to steps (odd) and slide-left (even)
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index % 2 === 0) {
            step.classList.add('slide-right');
        } else {
            step.classList.add('slide-left');
        }
        step.classList.add(`stagger-${(index % 4) + 1}`);
    });

    // Apply slide-up to diferenciais
    document.querySelectorAll('.diferencial-item').forEach((item, index) => {
        item.classList.add('slide-up', `stagger-${(index % 4) + 1}`);
    });

    // Apply fade-in to section headers
    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('fade-in');
    });

    // Apply slide-up to intro content
    const introContent = document.querySelector('.intro-content');
    if (introContent) {
        introContent.classList.add('slide-up');
    }

    // Apply blur-in to CTA content
    const ctaContent = document.querySelector('.cta-content');
    if (ctaContent) {
        ctaContent.classList.add('blur-in');
    }
}

// ============================================
// PARALLAX EFFECT FOR HERO BLOBS
// ============================================

function initParallaxBlobs() {
    const blobs = document.querySelectorAll('.blob');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.3;
            blob.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ============================================
// PARALLAX IMAGES
// ============================================

function initParallaxImages() {
    const parallaxImages = document.querySelectorAll('.parallax-image');

    window.addEventListener('scroll', () => {
        parallaxImages.forEach(img => {
            const rect = img.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const translateY = (scrollPercent - 0.5) * 100;
            img.style.transform = `translateY(${translateY}px)`;
        });
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// SMOOTH SCROLL WITH OFFSET
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// CURSOR GLOW EFFECT (Desktop Only)
// ============================================

function initCursorGlow() {
    if (window.innerWidth > 768) {
        const cursor = document.createElement('div');
        cursor.classList.add('cursor-glow');
        cursor.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }
}

// ============================================
// CARD TILT EFFECT (Desktop Only)
// ============================================

function initCardTilt() {
    if (window.innerWidth > 768) {
        const cards = document.querySelectorAll('.feature-card, .project-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
}

// ============================================
// COUNTER ANIMATION
// ============================================

function animateCounter(element, target, duration = 2000, suffix = '') {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + suffix;
        }
    }, 16);
}

// Initialize counters when they come into view
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target')) || 100;
                const suffix = entry.target.getAttribute('data-suffix') || '';
                animateCounter(entry.target, target, 2000, suffix);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

// ============================================
// LAZY LOAD IMAGES
// ============================================

function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// SECTION REVEAL ON SCROLL
// ============================================

function initSectionReveal() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => sectionObserver.observe(section));
}

// ============================================
// SCROLL VELOCITY DETECTION
// ============================================

let lastScrollTop = 0;
let scrollVelocity = 0;

function detectScrollVelocity() {
    window.addEventListener('scroll', () => {
        const currentScrollTop = window.pageYOffset;
        scrollVelocity = Math.abs(currentScrollTop - lastScrollTop);
        lastScrollTop = currentScrollTop;

        // Add class for fast scrolling
        if (scrollVelocity > 50) {
            document.body.classList.add('fast-scroll');
        } else {
            document.body.classList.remove('fast-scroll');
        }
    });
}

// ============================================
// INITIALIZE ALL SCROLL EFFECTS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Portfolio Premium with Advanced Scroll Effects Loaded!');

    // Initialize all features
    createScrollProgressBar();
    autoApplyScrollAnimations();
    initScrollAnimations();
    initParallaxBlobs();
    initParallaxImages();
    initCursorGlow();
    initCardTilt();
    initCounters();
    initLazyLoad();
    initSectionReveal();
    detectScrollVelocity();

    // Add entrance animation to hero
    const hero = document.querySelector('#hero');
    if (hero) {
        setTimeout(() => {
            hero.style.opacity = '1';
        }, 100);
    }
});

// ============================================
// PERFORMANCE: Reduce animations on low-end devices
// ============================================

if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--transition', 'all 0.2s ease');
}

// ============================================
// SCROLL TO TOP BUTTON (Optional)
// ============================================

function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.classList.add('scroll-to-top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--accent-gradient);
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 217, 255, 0.4);
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-5px) scale(1.1)';
        scrollBtn.style.boxShadow = '0 6px 20px rgba(0, 217, 255, 0.6)';
    });

    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0) scale(1)';
        scrollBtn.style.boxShadow = '0 4px 15px rgba(0, 217, 255, 0.4)';
    });
}

// Initialize scroll to top button
createScrollToTopButton();

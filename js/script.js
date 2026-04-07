// Evergreen Biotech - Main JavaScript File
// With FormSpree AJAX Integration + Partial Loading

// ============================================================================
// PARTIAL LOADING (nav + footer)
// Note: fetch() requires the site to be served over http(s).
// If you open the file directly (file://), partials won't load —
// run a local server: `python -m http.server` then open http://localhost:8000
// ============================================================================
async function loadPartial(targetSelector, url) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        target.innerHTML = await res.text();
    } catch (err) {
        console.warn('Could not load partial', url, '-', err.message,
            '\nIf you opened this file directly, serve it with a local web server instead.');
    }
}

async function loadLayout() {
    await Promise.all([
        loadPartial('#site-header', 'partials/nav.html'),
        loadPartial('#site-footer', 'partials/footer.html'),
    ]);
}

// ============================================================================
// INIT EVERYTHING (runs after partials are in the DOM)
// ============================================================================
async function init() {
    await loadLayout();

    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // MOBILE MENU TOGGLE
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        menuToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuToggle.click();
            }
        });
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // ACTIVE NAV HIGHLIGHTING
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // NAVBAR SCROLL SHADOW
    const navbarEl = document.querySelector('.navbar');
    if (navbarEl) {
        const onScroll = () => {
            if (window.scrollY > 10) navbarEl.classList.add('scrolled');
            else navbarEl.classList.remove('scrolled');
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // CONTACT FORM
    initContactForm();

    // FORM FIELD STYLING
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('focus', function () { this.parentElement.classList.add('focused'); });
        input.addEventListener('blur', function () {
            this.parentElement.classList.remove('focused');
            if (this.hasAttribute('required') && !this.value.trim()) this.classList.add('error');
            else this.classList.remove('error');
        });
        input.addEventListener('input', function () { this.classList.remove('error'); });
    });

    // SCROLL REVEAL ANIMATIONS
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('fade-in');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.service-card, .info-card, .stat-card, .team-member, .research-card, .initiative-card, .mvv-card, .breakthrough-card, .impact-card, .goal-card, .feature-item').forEach((el, i) => {
        el.classList.add('js-anim');
        el.style.transitionDelay = (i % 4) * 80 + 'ms';
        observer.observe(el);
    });

    // BACK TO TOP BUTTON
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Scroll to top');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');
    }, { passive: true });

    console.log('%c🌿 Evergreen Biotech', 'color: #10b981; font-size: 20px; font-weight: bold;');
}

// ============================================================================
// CONTACT FORM - FORMSPREE AJAX SUBMISSION
// ============================================================================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMessages = document.getElementById('form-messages');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        const formData = new FormData(contactForm);

        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-block';
        submitBtn.disabled = true;
        formMessages.innerHTML = '';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                showMessage(formMessages, 'success',
                    '✓ Thank you for contacting us! Your message has been sent successfully. We will get back to you within 24 hours.');
                contactForm.reset();
                formMessages.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                const data = await response.json();
                if (data.errors) {
                    const errors = data.errors.map(error => error.message).join(', ');
                    showMessage(formMessages, 'error', '✗ Error: ' + errors);
                } else {
                    showMessage(formMessages, 'error', '✗ Oops! There was a problem sending your message. Please try again.');
                }
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showMessage(formMessages, 'error', '✗ Network error. Please check your internet connection and try again.');
        } finally {
            btnText.style.display = 'inline-block';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    });
}

function showMessage(container, type, message) {
    container.innerHTML = `<div class="form-message ${type}">${message}</div>`;
    if (type === 'success') {
        setTimeout(() => {
            const messageEl = container.querySelector('.form-message');
            if (messageEl) {
                messageEl.style.opacity = '0';
                setTimeout(() => { container.innerHTML = ''; }, 300);
            }
        }, 10000);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

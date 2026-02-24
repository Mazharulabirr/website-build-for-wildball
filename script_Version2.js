// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    hamburger.classList.toggle('active');
});

// Smooth Scrolling
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Skip external links (e.g. contact.html) — let browser navigate
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#')) return;
        
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Only close mobile menu (not desktop nav)
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('mobile-open');
                hamburger.classList.remove('active');
            }
            
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Logo click — go home
const logoLink = document.getElementById('logoLink');
if (logoLink) {
    logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        const homeSection = document.querySelector('#home');
        if (homeSection) {
            homeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const email = input.value;
    
    if (email) {
        alert(`Thank you for subscribing! Check your email at ${email}`);
        input.value = '';
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-contact-submit');
        const origHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.classList.add('sent');
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = origHTML;
            btn.classList.remove('sent');
            btn.disabled = false;
            contactForm.reset();
        }, 3000);
    });
}

// Scroll Animation for Elements
// ==================== SCROLL REVEAL SYSTEM ====================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Auto-apply scroll-reveal to cards and section elements
document.querySelectorAll('.feature-card, .product-card').forEach(el => {
    el.classList.add('scroll-reveal');
    revealObserver.observe(el);
});

// Reveal section titles
document.querySelectorAll('.section-title, .testimonials-header h2, .cta-content, .newsletter h3').forEach(el => {
    el.classList.add('scroll-reveal');
    revealObserver.observe(el);
});

// Reveal testimonial cards
document.querySelectorAll('.testimonial-card').forEach(el => {
    el.classList.add('scroll-reveal-scale');
    revealObserver.observe(el);
});

// Reveal contact info cards and form
document.querySelectorAll('.contact-info-card, .contact-form-container').forEach(el => {
    el.classList.add('scroll-reveal');
    revealObserver.observe(el);
});

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
});

// Mouse Follow Effect on Hero
const heroVisual = document.querySelector('.hero-visual');
const ball = document.querySelector('.ball');

document.addEventListener('mousemove', (e) => {
    if (heroVisual && ball) {
        const rect = heroVisual.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const distX = (x - centerX) * 0.1;
        const distY = (y - centerY) * 0.1;
        
        ball.style.transform = `translate(${distX}px, ${distY}px)`;
    }
});

// Button Hover Effects with glow
const buttons = document.querySelectorAll('.btn, .btn-add-cart');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        if (!this.closest('.hero')) {
            this.style.transform = 'translateY(-3px) scale(1.03)';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        if (!this.closest('.hero')) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });

    // Ripple effect on click
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.35);
            width: 100px;
            height: 100px;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
            left: ${e.offsetX}px;
            top: ${e.offsetY}px;
        `;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

console.log('Wildball Landing Page Loaded Successfully! 🏀');

// ==================== HERO PARTICLES ====================
(function() {
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = document.querySelector('.hero');
    
    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let animId;

    function resize() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Track mouse for interaction
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => {
        mouseX = -1000;
        mouseY = -1000;
    });

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.15;
            this.speedY = (Math.random() - 0.5) * 0.15;
            this.opacity = Math.random() * 0.6 + 0.1;
            this.fadeSpeed = Math.random() * 0.001 + 0.0005;
            this.growing = Math.random() > 0.5;
            // Orange/amber color palette
            const colors = [
                [255, 140, 0],   // dark orange
                [255, 159, 28],  // amber
                [255, 179, 71],  // light orange
                [255, 200, 120], // pale gold
                [255, 255, 255]  // white sparkle
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Pulse opacity
            if (this.growing) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.7) this.growing = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.05) this.growing = true;
            }

            // Mouse repulsion
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                const force = (120 - dist) / 120;
                this.x += (dx / dist) * force * 0.5;
                this.y += (dy / dist) * force * 0.5;
            }

            // Wrap around edges
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create particles
    const count = Math.min(80, Math.floor(canvas.width * canvas.height / 8000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    // Draw connecting lines between nearby particles
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 130) {
                    const opacity = (1 - dist / 130) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 140, 0, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawLines();
        animId = requestAnimationFrame(animate);
    }

    animate();

    // Pause when not visible for performance
    const heroObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            if (!animId) animate();
        } else {
            cancelAnimationFrame(animId);
            animId = null;
        }
    }, { threshold: 0.1 });
    heroObserver.observe(hero);
})();

// ==================== PRODUCTS PAGE PARTICLES ====================
(function() {
    const canvas = document.getElementById('productsParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = document.querySelector('.products-hero');
    
    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let animId;

    function resize() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Track mouse for interaction
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => {
        mouseX = -1000;
        mouseY = -1000;
    });

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.15;
            this.speedY = (Math.random() - 0.5) * 0.15;
            this.opacity = Math.random() * 0.6 + 0.1;
            this.fadeSpeed = Math.random() * 0.001 + 0.0005;
            this.growing = Math.random() > 0.5;
            const colors = [
                [255, 140, 0],
                [255, 159, 28],
                [255, 179, 71],
                [255, 200, 120],
                [255, 255, 255]
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.growing) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.7) this.growing = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.05) this.growing = true;
            }

            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                const force = (120 - dist) / 120;
                this.x += (dx / dist) * force * 0.5;
                this.y += (dy / dist) * force * 0.5;
            }

            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.opacity})`;
            ctx.fill();
        }
    }

    const count = Math.min(80, Math.floor(canvas.width * canvas.height / 8000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 130) {
                    const opacity = (1 - dist / 130) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 140, 0, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawLines();
        animId = requestAnimationFrame(animate);
    }

    animate();

    const productsObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            if (!animId) animate();
        } else {
            if (animId) {
                cancelAnimationFrame(animId);
                animId = null;
            }
        }
    }, { threshold: 0.1 });
    productsObserver.observe(hero);
})();

// ==================== THEME TOGGLE ====================
(function() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
        console.error('Theme toggle button not found!');
        return;
    }

    // Check saved theme on load
    const savedTheme = localStorage.getItem('wildball-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('wildball-theme', newTheme);
        console.log('Theme switched to:', newTheme);
    });

    console.log('Theme toggle initialized. Current theme:', savedTheme);
})();

// Testimonials Carousel
class TestimonialsCarousel {
    constructor() {
        this.track = document.querySelector('.testimonials-track');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        
        this.currentIndex = 0;
        this.cardsPerView = 2; // Show 2 cards at a time
        this.cardWidth = 0;
        this.gap = 32; // 2rem in pixels
        
        this.init();
    }
    
    init() {
        if (!this.track || this.cards.length === 0) return;
        
        this.updateCardsPerView();
        this.updateCardWidth();
        this.attachEventListeners();
        this.updateCarousel();
        
        // Update on window resize
        window.addEventListener('resize', () => {
            this.updateCardsPerView();
            this.updateCardWidth();
            this.updateCarousel();
        });
    }
    
    updateCardsPerView() {
        if (window.innerWidth <= 768) {
            this.cardsPerView = 1;
        } else {
            this.cardsPerView = 2;
        }
    }
    
    updateCardWidth() {
        const containerWidth = this.track.offsetWidth;
        if (this.cardsPerView === 2) {
            this.cardWidth = (containerWidth - this.gap) / 2;
        } else {
            this.cardWidth = containerWidth;
        }
    }
    
    attachEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }
    
    updateCarousel() {
        let offset = 0;
        if (this.cardsPerView === 2) {
            offset = this.currentIndex * (this.cardWidth + this.gap);
        } else {
            offset = this.currentIndex * (this.cardWidth + this.gap);
        }
        
        this.track.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    nextSlide() {
        const maxIndex = Math.ceil(this.cards.length / this.cardsPerView) - 1;
        this.currentIndex = (this.currentIndex + 1) % (maxIndex + 1);
        this.updateCarousel();
    }
    
    prevSlide() {
        const maxIndex = Math.ceil(this.cards.length / this.cardsPerView) - 1;
        this.currentIndex = (this.currentIndex - 1 + maxIndex + 1) % (maxIndex + 1);
        this.updateCarousel();
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }
}

// Initialize testimonials carousel
const testimonialCarousel = new TestimonialsCarousel();

// Auto-rotate testimonials every 8 seconds
setInterval(() => {
    if (testimonialCarousel) {
        testimonialCarousel.nextSlide();
    }
}, 8000);

// ==================== AUTHENTICATION SYSTEM ====================
(function() {
    // DOM Elements
    const loginBtn = document.getElementById('loginBtn');
    const authModal = document.getElementById('authModal');
    const authClose = document.getElementById('authClose');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const loginSubmit = document.getElementById('loginSubmit');
    const signupSubmit = document.getElementById('signupSubmit');
    const loginMessage = document.getElementById('loginMessage');
    const signupMessage = document.getElementById('signupMessage');
    const authBtnWrapper = document.getElementById('authBtnWrapper');
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const userDisplayName = document.getElementById('userDisplayName');
    const dropdownName = document.getElementById('dropdownName');
    const dropdownRole = document.getElementById('dropdownRole');
    const dashboardLink = document.getElementById('dashboardLink');
    const ordersLink = document.getElementById('ordersLink');
    const settingsLink = document.getElementById('settingsLink');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminDashboard = document.getElementById('adminDashboard');
    const adminClose = document.getElementById('adminClose');

    // Helper: get current logged in user (from API client cache)
    function getCurrentUser() {
        return WildballAPI.getCurrentUser();
    }

    // Show message
    function showMessage(el, text, type) {
        el.textContent = text;
        el.className = 'auth-message ' + type;
        el.style.display = 'block';
        setTimeout(() => { el.style.display = 'none'; }, 3000);
    }

    // Update UI based on login state
    function updateAuthUI() {
        const user = getCurrentUser();
        if (user) {
            authBtnWrapper.style.display = 'none';
            userProfileBtn.style.display = 'block';
            userDisplayName.textContent = user.name.split(' ')[0];
            dropdownName.textContent = user.name;
            dropdownRole.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
            
            if (user.role === 'admin') {
                dashboardLink.style.display = 'flex';
            } else {
                dashboardLink.style.display = 'none';
            }
        } else {
            authBtnWrapper.style.display = 'block';
            userProfileBtn.style.display = 'none';
        }
    }

    // Initialize UI on load
    updateAuthUI();

    // Open auth modal
    loginBtn.addEventListener('click', () => {
        authModal.classList.add('show');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    });

    // Close modal
    authClose.addEventListener('click', () => {
        authModal.classList.remove('show');
    });

    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('show');
        }
    });

    // Switch forms
    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    });

    // Signup
    signupSubmit.addEventListener('click', async () => {
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const role = document.getElementById('signupRole').value;

        if (!name || !email || !password) {
            showMessage(signupMessage, 'Please fill in all fields.', 'error');
            return;
        }
        if (password.length < 6) {
            showMessage(signupMessage, 'Password must be at least 6 characters.', 'error');
            return;
        }

        try {
            const result = await WildballAPI.register(name, email, password, role);
            if (!result.success) {
                showMessage(signupMessage, result.message || 'Registration failed.', 'error');
                return;
            }
            showMessage(signupMessage, 'Account created successfully! Logging in...', 'success');
            setTimeout(() => {
                authModal.classList.remove('show');
                updateAuthUI();
                document.getElementById('signupName').value = '';
                document.getElementById('signupEmail').value = '';
                document.getElementById('signupPassword').value = '';
            }, 1000);
        } catch (err) {
            showMessage(signupMessage, 'Registration failed. Please try again.', 'error');
        }
    });

    // Login
    loginSubmit.addEventListener('click', async () => {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            showMessage(loginMessage, 'Please fill in all fields.', 'error');
            return;
        }

        try {
            const result = await WildballAPI.login(email, password);
            if (!result.success) {
                showMessage(loginMessage, result.message || 'Invalid email or password.', 'error');
                return;
            }
            showMessage(loginMessage, 'Login successful! Welcome back.', 'success');
            setTimeout(() => {
                authModal.classList.remove('show');
                updateAuthUI();
                document.getElementById('loginEmail').value = '';
                document.getElementById('loginPassword').value = '';
            }, 1000);
        } catch (err) {
            showMessage(loginMessage, 'Login failed. Please try again.', 'error');
        }
    });

    // User menu toggle
    userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!userProfileBtn.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });

    // Logout
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        WildballAPI.logout();
        userDropdown.classList.remove('show');
        updateAuthUI();
    });

    // Admin Dashboard
    dashboardLink.addEventListener('click', (e) => {
        e.preventDefault();
        userDropdown.classList.remove('show');
        openAdminDashboard();
    });

    adminClose.addEventListener('click', () => {
        adminDashboard.style.display = 'none';
    });

    adminDashboard.addEventListener('click', (e) => {
        if (e.target === adminDashboard) {
            adminDashboard.style.display = 'none';
        }
    });

    // ==================== PRODUCT STOCK SYSTEM ====================
    let cachedProducts = [];

    async function fetchProducts() {
        try {
            const result = await WildballAPI.getProducts();
            if (result.success) {
                cachedProducts = result.products;
            }
        } catch (err) {
            console.error('Failed to fetch products:', err);
        }
        return cachedProducts;
    }

    function getProducts() {
        return cachedProducts;
    }

    // Expose globally so products page can use it
    window.getProducts = getProducts;
    window.fetchProducts = fetchProducts;

    // Load products from API on init
    fetchProducts();

    // ==================== INVOICE SYSTEM ====================
    // Invoices are now generated server-side via WildballAPI.placeOrder()
    // getInvoices, saveInvoices, generateInvoice removed — server handles this

    function renderInvoiceHTML(invoice) {
        return `
            <div class="invoice-header-row">
                <div class="invoice-brand">
                    <i class="fas fa-basketball"></i>
                    <h2>WILDBALL</h2>
                </div>
                <div class="invoice-meta">
                    <h3>INVOICE</h3>
                    <p><strong>${invoice.invoiceId}</strong></p>
                    <p>Date: ${invoice.date}</p>
                    <p>Order: #${invoice.orderId}</p>
                </div>
            </div>
            <div class="invoice-parties">
                <div class="invoice-from">
                    <h4>From</h4>
                    <p><strong>Wildball Store</strong></p>
                    <p>123 Basketball Avenue</p>
                    <p>Dhaka, Bangladesh</p>
                    <p>support@wildball.com</p>
                </div>
                <div class="invoice-to">
                    <h4>Bill To</h4>
                    <p><strong>${invoice.customerName}</strong></p>
                    <p>${invoice.customerAddress}</p>
                    <p>${invoice.customerEmail}</p>
                    ${invoice.customerPhone ? `<p>${invoice.customerPhone}</p>` : ''}
                </div>
            </div>
            <table class="invoice-items-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${invoice.items.map((item, i) => `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${item.name}</td>
                            <td>${item.qty}</td>
                            <td>$${parseFloat(item.price).toFixed(2)}</td>
                            <td>$${(item.price * item.qty).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="invoice-totals">
                <div class="invoice-totals-table">
                    <div class="total-row"><span>Subtotal</span><span>$${invoice.subtotal}</span></div>
                    <div class="total-row"><span>Tax (5%)</span><span>$${invoice.tax}</span></div>
                    <div class="total-row grand"><span>Grand Total</span><span>$${invoice.total}</span></div>
                </div>
            </div>
            <div class="invoice-footer-row">
                <p><span class="invoice-payment-badge"><i class="fas fa-wallet"></i> ${invoice.payment}</span></p>
                <p style="margin-top:10px;">Thank you for shopping with <strong>Wildball</strong>!</p>
                <p>www.wildball.com</p>
            </div>
        `;
    }

    function downloadInvoicePDF(invoice) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const pageW = doc.internal.pageSize.getWidth();
        let y = 20;

        // Header
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(59, 25, 11);
        doc.text('WILDBALL', 20, y);
        doc.setFontSize(14);
        doc.text('INVOICE', pageW - 20, y, { align: 'right' });
        y += 8;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100);
        doc.text(invoice.invoiceId, pageW - 20, y, { align: 'right' });
        y += 5;
        doc.text('Date: ' + invoice.date, pageW - 20, y, { align: 'right' });
        y += 5;
        doc.text('Order: #' + invoice.orderId, pageW - 20, y, { align: 'right' });

        // Line
        y += 6;
        doc.setDrawColor(59, 25, 11);
        doc.setLineWidth(0.8);
        doc.line(20, y, pageW - 20, y);
        y += 12;

        // From / To
        doc.setFontSize(8);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(150);
        doc.text('FROM', 20, y);
        doc.text('BILL TO', 110, y);
        y += 6;
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(50);
        doc.setFontSize(10);
        doc.text('Wildball Store', 20, y);
        doc.text(invoice.customerName, 110, y);
        y += 5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(80);
        doc.text('123 Basketball Avenue', 20, y);
        doc.text(invoice.customerAddress || '', 110, y);
        y += 5;
        doc.text('Dhaka, Bangladesh', 20, y);
        doc.text(invoice.customerEmail, 110, y);
        y += 5;
        doc.text('support@wildball.com', 20, y);
        if (invoice.customerPhone) doc.text(invoice.customerPhone, 110, y);
        y += 12;

        // Items table header
        const colX = [20, 28, 100, 125, 150, pageW - 20];
        doc.setFillColor(59, 25, 11);
        doc.rect(20, y, pageW - 40, 8, 'F');
        doc.setTextColor(255);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'bold');
        y += 5.5;
        doc.text('#', 24, y);
        doc.text('Item', 34, y);
        doc.text('Qty', 120, y);
        doc.text('Price', 140, y);
        doc.text('Total', pageW - 24, y, { align: 'right' });
        y += 6;

        // Items
        doc.setTextColor(50);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        invoice.items.forEach((item, i) => {
            doc.text(String(i + 1), 24, y);
            doc.text(item.name, 34, y);
            doc.text(String(item.qty), 122, y);
            doc.text('$' + parseFloat(item.price).toFixed(2), 140, y);
            doc.text('$' + (item.price * item.qty).toFixed(2), pageW - 24, y, { align: 'right' });
            y += 7;
        });

        // Totals
        y += 5;
        doc.setDrawColor(200);
        doc.line(120, y, pageW - 20, y);
        y += 8;
        doc.setFontSize(9);
        doc.text('Subtotal:', 130, y);
        doc.text('$' + invoice.subtotal, pageW - 24, y, { align: 'right' });
        y += 6;
        doc.text('Tax (5%):', 130, y);
        doc.text('$' + invoice.tax, pageW - 24, y, { align: 'right' });
        y += 8;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(59, 25, 11);
        doc.text('Total:', 130, y);
        doc.text('$' + invoice.total, pageW - 24, y, { align: 'right' });

        // Payment
        y += 12;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100);
        doc.text('Payment: ' + invoice.payment, 20, y);

        // Footer
        y += 15;
        doc.setDrawColor(220);
        doc.line(20, y, pageW - 20, y);
        y += 8;
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text('Thank you for shopping with Wildball!', pageW / 2, y, { align: 'center' });
        y += 4;
        doc.text('www.wildball.com', pageW / 2, y, { align: 'center' });

        doc.save(invoice.invoiceId + '.pdf');
    }

    // Make downloadInvoicePDF accessible
    window.downloadInvoicePDF = downloadInvoicePDF;

    // ==================== ADMIN DASHBOARD TABS ====================
    const adminTabs = document.querySelectorAll('.admin-tab');
    adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            adminTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(tab.dataset.tab);
            if (target) target.classList.add('active');
        });
    });

    // ==================== ADMIN DASHBOARD OPEN ====================
    let adminOrdersCache = [];
    let adminProductsCache = [];
    let adminInvoicesCache = [];
    let adminUsersCache = [];

    async function openAdminDashboard(activeTab) {
        try {
            const [statsRes, ordersRes, productsRes, invoicesRes, usersRes] = await Promise.all([
                WildballAPI.getAdminStats(),
                WildballAPI.getAllOrders({}),
                WildballAPI.getAllProducts(),
                WildballAPI.getAdminInvoices(),
                WildballAPI.getAdminUsers()
            ]);

            // Stats
            if (statsRes.success) {
                document.getElementById('totalUsers').textContent = statsRes.stats.totalUsers;
                document.getElementById('totalOrders').textContent = statsRes.stats.totalOrders;
                document.getElementById('totalRevenue').textContent = '$' + parseFloat(statsRes.stats.totalRevenue || 0).toFixed(2);
                document.getElementById('totalProducts').textContent = statsRes.stats.totalProducts;
            }

            adminOrdersCache = ordersRes.success ? ordersRes.orders : [];
            adminProductsCache = productsRes.success ? productsRes.products : [];
            adminInvoicesCache = invoicesRes.success ? invoicesRes.invoices : [];
            adminUsersCache = usersRes.success ? usersRes.users : [];

            // Load all tabs
            loadAdminOrders(adminOrdersCache);
            loadAdminProducts(adminProductsCache);
            loadAdminInvoices(adminInvoicesCache);
            loadAdminUsers(adminUsersCache);
        } catch (err) {
            console.error('Failed to load admin dashboard:', err);
        }

        // Set active tab if specified
        if (activeTab) {
            adminTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
            const tabBtn = document.querySelector(`.admin-tab[data-tab="${activeTab}"]`);
            if (tabBtn) tabBtn.classList.add('active');
            const tabContent = document.getElementById(activeTab);
            if (tabContent) tabContent.classList.add('active');
        }

        adminDashboard.style.display = 'flex';
    }

    // ==================== ADMIN: ORDERS ====================
    function loadAdminOrders(orders) {
        const body = document.getElementById('adminOrdersBody');
        const empty = document.getElementById('adminOrdersEmpty');
        const filter = document.getElementById('orderFilterStatus').value;
        const search = document.getElementById('orderSearchInput').value.toLowerCase();

        let filtered = orders;
        if (filter !== 'all') filtered = filtered.filter(o => o.status === filter);
        if (search) filtered = filtered.filter(o =>
            o.orderId.toLowerCase().includes(search) ||
            o.name.toLowerCase().includes(search) ||
            o.email.toLowerCase().includes(search)
        );

        body.innerHTML = '';
        if (filtered.length === 0) {
            empty.style.display = 'block';
            return;
        }
        empty.style.display = 'none';

        filtered.slice().reverse().forEach((order, i) => {
            const tr = document.createElement('tr');
            const itemsSummary = order.items.map(it => `${it.name} x${it.qty}`).join(', ');
            tr.innerHTML = `
                <td><strong>#${order.orderId}</strong><br><small style="color:var(--muted-text)">${order.date}</small></td>
                <td>${order.name}<br><small style="color:var(--muted-text)">${order.email}</small></td>
                <td><small>${itemsSummary}</small></td>
                <td><strong>$${order.total}</strong></td>
                <td>${order.payment}</td>
                <td><span class="order-status ${order.status}">${order.status}</span></td>
                <td>
                    <div class="admin-row-actions">
                        <button class="btn-admin-sm btn-status" data-order-id="${order.orderId}" title="Update Status"><i class="fas fa-edit"></i></button>
                        <button class="btn-admin-sm btn-invoice" data-order-id="${order.orderId}" title="View Invoice"><i class="fas fa-file-invoice"></i></button>
                    </div>
                </td>
            `;
            body.appendChild(tr);
        });

        // Status buttons
        body.querySelectorAll('.btn-status').forEach(btn => {
            btn.addEventListener('click', () => {
                const orderId = btn.dataset.orderId;
                openOrderStatusModal(orderId);
            });
        });

        // Invoice buttons
        body.querySelectorAll('.btn-invoice').forEach(btn => {
            btn.addEventListener('click', async () => {
                const orderId = btn.dataset.orderId;
                try {
                    const result = await WildballAPI.getOrderInvoice(orderId);
                    if (result.success && result.invoice) {
                        openInvoicePreview(result.invoice);
                    } else {
                        alert('Invoice not found for this order.');
                    }
                } catch (err) {
                    alert('Failed to load invoice.');
                }
            });
        });
    }

    // Filter/search handlers
    document.getElementById('orderFilterStatus').addEventListener('change', () => {
        loadAdminOrders(adminOrdersCache);
    });

    document.getElementById('orderSearchInput').addEventListener('input', () => {
        loadAdminOrders(adminOrdersCache);
    });

    // Order Status Modal
    function openOrderStatusModal(orderId) {
        const order = adminOrdersCache.find(o => o.orderId === orderId || o._id === orderId);
        if (!order) return;

        document.getElementById('statusOrderId').value = orderId;
        document.getElementById('statusOrderInfo').innerHTML = `
            <strong>#${order.orderId}</strong> — ${order.name} — $${order.total}
        `;

        // Set current status
        const radios = document.querySelectorAll('input[name="newStatus"]');
        radios.forEach(r => { r.checked = r.value === order.status; });

        document.getElementById('orderStatusModal').style.display = 'flex';
    }

    document.getElementById('orderStatusClose').addEventListener('click', () => {
        document.getElementById('orderStatusModal').style.display = 'none';
    });

    document.getElementById('orderStatusModal').addEventListener('click', (e) => {
        if (e.target.id === 'orderStatusModal') e.target.style.display = 'none';
    });

    document.getElementById('updateStatusBtn').addEventListener('click', async () => {
        const orderId = document.getElementById('statusOrderId').value;
        const newStatus = document.querySelector('input[name="newStatus"]:checked');
        if (!newStatus) { alert('Please select a status!'); return; }

        try {
            await WildballAPI.updateOrderStatus(orderId, newStatus.value);
        } catch (err) {
            alert('Failed to update order status.');
        }

        document.getElementById('orderStatusModal').style.display = 'none';
        openAdminDashboard('admin-orders');
    });

    // ==================== ADMIN: PRODUCTS ====================
    function loadAdminProducts(products) {
        const body = document.getElementById('adminProductsBody');
        body.innerHTML = '';

        products.forEach((product) => {
            const stockStatus = product.stock <= 0 ? 'out-of-stock' : product.stock <= 10 ? 'low-stock' : 'in-stock';
            const stockLabel = product.stock <= 0 ? 'Out of Stock' : product.stock <= 10 ? 'Low Stock' : 'In Stock';
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${product.emoji} <strong>${product.name}</strong>${product.badge ? ` <span class="role-badge customer">${product.badge}</span>` : ''}</td>
                <td><strong>$${product.price.toFixed(2)}</strong></td>
                <td>${product.stock}</td>
                <td><span class="stock-badge ${stockStatus}">${stockLabel}</span></td>
                <td>${product.sold || 0}</td>
                <td>
                    <div class="admin-row-actions">
                        <button class="btn-admin-sm btn-stock" data-product-id="${product._id}" title="Update Stock"><i class="fas fa-cubes"></i></button>
                        <button class="btn-admin-sm btn-edit" data-product-id="${product._id}" title="Edit"><i class="fas fa-pen"></i></button>
                        <button class="btn-admin-sm btn-delete" data-product-id="${product._id}" title="Delete"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            `;
            body.appendChild(tr);
        });

        // Stock buttons
        body.querySelectorAll('.btn-stock').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = btn.dataset.productId;
                openStockUpdateModal(productId);
            });
        });

        // Edit buttons
        body.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = btn.dataset.productId;
                openProductForm(productId);
            });
        });

        // Delete buttons
        body.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', async () => {
                const productId = btn.dataset.productId;
                const product = adminProductsCache.find(p => p._id === productId);
                if (product && confirm(`Delete "${product.name}"?`)) {
                    try {
                        await WildballAPI.deleteProduct(productId);
                        openAdminDashboard('admin-products');
                    } catch (err) {
                        alert('Failed to delete product.');
                    }
                }
            });
        });
    }

    // ==================== QUICK STOCK UPDATE ====================
    function openStockUpdateModal(productId) {
        const product = adminProductsCache.find(p => p._id === productId);
        if (!product) return;

        document.getElementById('stockProductId').value = productId;
        document.getElementById('stockProductInfo').innerHTML = `
            <span class="stock-product-emoji">${product.emoji}</span>
            <span class="stock-product-name">${product.name}</span>
        `;
        document.getElementById('stockCurrentQty').textContent = product.stock;
        document.getElementById('stockNewQty').value = product.stock;

        document.getElementById('stockUpdateModal').style.display = 'flex';
    }

    document.getElementById('stockUpdateClose').addEventListener('click', () => {
        document.getElementById('stockUpdateModal').style.display = 'none';
    });

    document.getElementById('stockUpdateModal').addEventListener('click', (e) => {
        if (e.target.id === 'stockUpdateModal') e.target.style.display = 'none';
    });

    // +/- buttons
    document.getElementById('stockMinus10').addEventListener('click', () => {
        const el = document.getElementById('stockNewQty');
        el.value = Math.max(0, parseInt(el.value || 0) - 10);
    });
    document.getElementById('stockMinus1').addEventListener('click', () => {
        const el = document.getElementById('stockNewQty');
        el.value = Math.max(0, parseInt(el.value || 0) - 1);
    });
    document.getElementById('stockPlus1').addEventListener('click', () => {
        const el = document.getElementById('stockNewQty');
        el.value = parseInt(el.value || 0) + 1;
    });
    document.getElementById('stockPlus10').addEventListener('click', () => {
        const el = document.getElementById('stockNewQty');
        el.value = parseInt(el.value || 0) + 10;
    });

    // Quick set buttons
    document.querySelectorAll('.stock-quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('stockNewQty').value = btn.dataset.val;
        });
    });

    // Save stock
    document.getElementById('saveStockBtn').addEventListener('click', async () => {
        const productId = document.getElementById('stockProductId').value;
        const newStock = parseInt(document.getElementById('stockNewQty').value);

        if (isNaN(newStock) || newStock < 0) {
            alert('Please enter a valid stock quantity!');
            return;
        }

        try {
            await WildballAPI.updateStock(productId, newStock);
        } catch (err) {
            alert('Failed to update stock.');
        }

        document.getElementById('stockUpdateModal').style.display = 'none';
        openAdminDashboard('admin-products');
    });

    // Product Form Modal
    document.getElementById('addProductBtn').addEventListener('click', () => openProductForm(null));

    document.getElementById('productFormClose').addEventListener('click', () => {
        document.getElementById('productFormModal').style.display = 'none';
    });

    document.getElementById('productFormModal').addEventListener('click', (e) => {
        if (e.target.id === 'productFormModal') e.target.style.display = 'none';
    });

    function openProductForm(productId) {
        const title = document.getElementById('productFormTitle');
        document.getElementById('editProductId').value = productId || '';
        
        if (productId) {
            const product = adminProductsCache.find(p => p._id === productId);
            if (!product) return;
            title.innerHTML = '<i class="fas fa-pen"></i> Edit Product';
            document.getElementById('productNameInput').value = product.name;
            document.getElementById('productPriceInput').value = product.price;
            document.getElementById('productStockInput').value = product.stock;
            document.getElementById('productEmojiInput').value = product.emoji;
            document.getElementById('productBadgeInput').value = product.badge || '';
            document.getElementById('productDescInput').value = product.desc || '';
        } else {
            title.innerHTML = '<i class="fas fa-plus-circle"></i> Add Product';
            document.getElementById('productNameInput').value = '';
            document.getElementById('productPriceInput').value = '';
            document.getElementById('productStockInput').value = '';
            document.getElementById('productEmojiInput').value = '';
            document.getElementById('productBadgeInput').value = '';
            document.getElementById('productDescInput').value = '';
        }

        document.getElementById('productFormModal').style.display = 'flex';
    }

    document.getElementById('saveProductBtn').addEventListener('click', async () => {
        const name = document.getElementById('productNameInput').value.trim();
        const price = parseFloat(document.getElementById('productPriceInput').value);
        const stock = parseInt(document.getElementById('productStockInput').value);
        const emoji = document.getElementById('productEmojiInput').value.trim() || '📦';
        const badge = document.getElementById('productBadgeInput').value;
        const desc = document.getElementById('productDescInput').value.trim();
        const editId = document.getElementById('editProductId').value;

        if (!name || isNaN(price) || isNaN(stock)) {
            alert('Please fill in Name, Price and Stock!');
            return;
        }

        try {
            if (editId) {
                await WildballAPI.updateProduct(editId, { name, price, stock, emoji, badge, desc });
            } else {
                await WildballAPI.createProduct({ name, price, stock, emoji, badge, desc });
            }
        } catch (err) {
            alert('Failed to save product.');
        }

        document.getElementById('productFormModal').style.display = 'none';
        openAdminDashboard('admin-products');
    });

    // ==================== ADMIN: INVOICES ====================
    function loadAdminInvoices(invoices) {
        const body = document.getElementById('adminInvoicesBody');
        const empty = document.getElementById('adminInvoicesEmpty');
        const search = document.getElementById('invoiceSearchInput').value.toLowerCase();

        let filtered = invoices;
        if (search) filtered = filtered.filter(inv =>
            inv.invoiceId.toLowerCase().includes(search) ||
            inv.orderId.toLowerCase().includes(search) ||
            inv.customerName.toLowerCase().includes(search)
        );

        body.innerHTML = '';
        if (filtered.length === 0) {
            empty.style.display = 'block';
            return;
        }
        empty.style.display = 'none';

        filtered.slice().reverse().forEach(inv => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${inv.invoiceId}</strong></td>
                <td>#${inv.orderId}</td>
                <td>${inv.customerName}<br><small style="color:var(--muted-text)">${inv.customerEmail}</small></td>
                <td>${inv.date}</td>
                <td><strong>$${inv.total}</strong></td>
                <td>
                    <div class="admin-row-actions">
                        <button class="btn-admin-sm btn-view" data-invoice-id="${inv.invoiceId}" title="View"><i class="fas fa-eye"></i></button>
                        <button class="btn-admin-sm btn-download" data-invoice-id="${inv.invoiceId}" title="Download PDF"><i class="fas fa-download"></i></button>
                    </div>
                </td>
            `;
            body.appendChild(tr);
        });

        body.querySelectorAll('.btn-view').forEach(btn => {
            btn.addEventListener('click', () => {
                const inv = invoices.find(i => i.invoiceId === btn.dataset.invoiceId);
                if (inv) openInvoicePreview(inv);
            });
        });

        body.querySelectorAll('.btn-download').forEach(btn => {
            btn.addEventListener('click', () => {
                const inv = invoices.find(i => i.invoiceId === btn.dataset.invoiceId);
                if (inv) downloadInvoicePDF(inv);
            });
        });
    }

    document.getElementById('invoiceSearchInput').addEventListener('input', () => {
        loadAdminInvoices(adminInvoicesCache);
    });

    // Invoice Preview
    function openInvoicePreview(invoice) {
        document.getElementById('invoiceContent').innerHTML = renderInvoiceHTML(invoice);
        document.getElementById('invoicePreviewModal').style.display = 'flex';

        // Wire download button
        document.getElementById('downloadInvoiceBtn').onclick = () => downloadInvoicePDF(invoice);
    }

    document.getElementById('invoicePreviewClose').addEventListener('click', () => {
        document.getElementById('invoicePreviewModal').style.display = 'none';
    });

    document.getElementById('invoicePreviewModal').addEventListener('click', (e) => {
        if (e.target.id === 'invoicePreviewModal') e.target.style.display = 'none';
    });

    // ==================== ADMIN: USERS ====================
    function loadAdminUsers(users) {
        const usersTableBody = document.getElementById('usersTableBody');
        usersTableBody.innerHTML = '';

        users.forEach((user) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone || '—'}</td>
                <td><span class="role-badge ${user.role}">${user.role}</span></td>
                <td><button class="btn-delete-user" data-user-id="${user._id}">Delete</button></td>
            `;
            usersTableBody.appendChild(tr);
        });

        usersTableBody.querySelectorAll('.btn-delete-user').forEach(btn => {
            btn.addEventListener('click', async () => {
                const userId = btn.getAttribute('data-user-id');
                const user = adminUsersCache.find(u => u._id === userId);
                const currentUser = getCurrentUser();
                if (user && user.email === currentUser.email) {
                    alert('You cannot delete your own account!');
                    return;
                }
                if (user && confirm('Delete user ' + user.name + '?')) {
                    try {
                        await WildballAPI.deleteUser(userId);
                        openAdminDashboard('admin-users');
                    } catch (err) {
                        alert('Failed to delete user.');
                    }
                }
            });
        });
    }

    // Orders link -> open customer dashboard
    ordersLink.addEventListener('click', (e) => {
        e.preventDefault();
        userDropdown.classList.remove('show');
        openCustomerDashboard();
    });

    // Settings link -> open customer dashboard profile tab
    settingsLink.addEventListener('click', (e) => {
        e.preventDefault();
        userDropdown.classList.remove('show');
        openCustomerDashboard('profile');
    });

    // Allow Enter key for login/signup
    document.getElementById('loginPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loginSubmit.click();
    });
    document.getElementById('signupPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') signupSubmit.click();
    });

    console.log('Auth system initialized.');

    // ==================== CUSTOMER DASHBOARD ====================
    const customerDashboard = document.getElementById('customerDashboard');
    const customerClose = document.getElementById('customerClose');
    const customerTabs = document.querySelectorAll('.customer-tab');

    async function openCustomerDashboard(tab = 'orders') {
        const user = getCurrentUser();
        if (!user) { alert('Please login first!'); return; }

        // Set active tab
        customerTabs.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.customer-tab-content').forEach(c => c.classList.remove('active'));
        
        const targetTab = document.querySelector(`.customer-tab[data-tab="${tab}"]`);
        if (targetTab) targetTab.classList.add('active');
        
        const tabMap = { orders: 'ordersTab', profile: 'profileTab', wishlist: 'wishlistTab' };
        const tabEl = document.getElementById(tabMap[tab]);
        if (tabEl) tabEl.classList.add('active');

        // Load orders from API
        await loadOrders();

        // Load profile from API
        try {
            const profileRes = await WildballAPI.getProfile();
            if (profileRes.success) {
                const u = profileRes.user;
                document.getElementById('profileName').value = u.name || '';
                document.getElementById('profileEmail').value = u.email || '';
                document.getElementById('profilePhone').value = u.phone || '';
                document.getElementById('profileAddress').value = u.address || '';
            }
        } catch (err) {
            document.getElementById('profileName').value = user.name || '';
            document.getElementById('profileEmail').value = user.email || '';
        }

        customerDashboard.style.display = 'flex';
    }

    // Make openCustomerDashboard available globally
    window.openCustomerDashboard = openCustomerDashboard;

    customerClose.addEventListener('click', () => {
        customerDashboard.style.display = 'none';
    });

    customerDashboard.addEventListener('click', (e) => {
        if (e.target === customerDashboard) customerDashboard.style.display = 'none';
    });

    customerTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            customerTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.customer-tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const tabMap = { orders: 'ordersTab', profile: 'profileTab', wishlist: 'wishlistTab' };
            const tabEl = document.getElementById(tabMap[tab.dataset.tab]);
            if (tabEl) tabEl.classList.add('active');
        });
    });

    // Save Profile
    document.getElementById('saveProfileBtn').addEventListener('click', async () => {
        const user = getCurrentUser();
        if (!user) return;

        const name = document.getElementById('profileName').value.trim();
        const phone = document.getElementById('profilePhone').value.trim();
        const address = document.getElementById('profileAddress').value.trim();

        try {
            const result = await WildballAPI.updateProfile({ name, phone, address });
            if (result.success) {
                updateAuthUI();
                alert('Profile updated successfully!');
            } else {
                alert(result.message || 'Failed to update profile.');
            }
        } catch (err) {
            alert('Failed to update profile.');
        }
    });

    async function loadOrders() {
        const ordersList = document.getElementById('ordersList');
        ordersList.innerHTML = '';

        try {
            const result = await WildballAPI.getMyOrders();
            const userOrders = result.success ? result.orders : [];

            if (userOrders.length === 0) {
                ordersList.innerHTML = `<div class="orders-empty"><i class="fas fa-box-open"></i><p>No orders yet</p><small>Start shopping to see your orders here!</small></div>`;
                return;
            }

            userOrders.reverse().forEach(order => {
                const statuses = ['processing', 'shipped', 'delivered'];
                const statusLabel = order.status || statuses[Math.floor(Math.random() * statuses.length)];
                const card = document.createElement('div');
                card.className = 'order-card';
                card.innerHTML = `
                    <div class="order-card-header">
                        <div>
                            <span class="order-id">#${order.orderId}</span>
                            <span class="order-date"> • ${order.date}</span>
                        </div>
                        <span class="order-status ${statusLabel}">${statusLabel}</span>
                    </div>
                    <div class="order-items-list">
                        ${order.items.map(i => `<span>• ${i.name} x${i.qty} — $${(i.price * i.qty).toFixed(2)}</span>`).join('')}
                    </div>
                    <div class="order-card-footer">
                        <span class="order-total">$${order.total}</span>
                        <span class="order-payment"><i class="fas fa-wallet"></i> ${order.payment}</span>
                    </div>
                `;
                ordersList.appendChild(card);
            });
        } catch (err) {
            ordersList.innerHTML = `<div class="orders-empty"><i class="fas fa-box-open"></i><p>Failed to load orders</p><small>Please try again later.</small></div>`;
        }
    }

})();

// ==================== SHOPPING CART SYSTEM ====================
(function() {
    try {
    // Product catalog loaded from API (use cached products from auth IIFE)
    // Falls back to hardcoded homepage products if API is unavailable
    const fallbackProducts = [
        { id: 1, _id: '1', name: 'Pro Basketball Shoes', price: 129.99, emoji: '👟' },
        { id: 2, _id: '2', name: 'Official Game Ball', price: 49.99, emoji: '🏀' },
        { id: 3, _id: '3', name: 'Performance Jersey', price: 59.99, emoji: '👕' }
    ];

    function getProductCatalog() {
        const apiProducts = window.getProducts ? window.getProducts() : [];
        return apiProducts.length > 0 ? apiProducts : fallbackProducts;
    }

    // Cart state (uses WildballAPI client-side cart)
    function getCart() {
        return WildballAPI.getCart();
    }
    function saveCart(cart) {
        WildballAPI.saveCart(cart);
    }

    // DOM
    const cartIconBtn = document.getElementById('cartIconBtn');
    const cartCount = document.getElementById('cartCount');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartTax = document.getElementById('cartTax');
    const cartGrandTotal = document.getElementById('cartGrandTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');

    // Update cart count badge
    function updateCartBadge() {
        const cart = getCart();
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCount.textContent = total;
        cartCount.classList.toggle('hidden', total === 0);
    }

    // Render cart
    function renderCart() {
        const cart = getCart();
        
        // Clear previous items (keep empty div)
        const existingItems = cartItems.querySelectorAll('.cart-item');
        existingItems.forEach(el => el.remove());

        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartFooter.style.display = 'none';
            return;
        }

        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        let subtotal = 0;
        cart.forEach((item, index) => {
            subtotal += item.price * item.qty;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    <div class="cart-item-qty">
                        <button class="qty-minus" data-index="${index}">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-plus" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${index}" title="Remove"><i class="fas fa-trash"></i></button>
            `;
            cartItems.appendChild(div);
        });

        const tax = subtotal * 0.05;
        const grand = subtotal + tax;
        cartTotalPrice.textContent = '$' + subtotal.toFixed(2);
        cartTax.textContent = '$' + tax.toFixed(2);
        cartGrandTotal.textContent = '$' + grand.toFixed(2);

        // Qty buttons
        cartItems.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const cart = getCart();
                const idx = parseInt(btn.dataset.index);
                if (cart[idx].qty > 1) { cart[idx].qty--; }
                else { cart.splice(idx, 1); }
                saveCart(cart);
                renderCart();
                updateCartBadge();
            });
        });

        cartItems.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const cart = getCart();
                const idx = parseInt(btn.dataset.index);
                cart[idx].qty++;
                saveCart(cart);
                renderCart();
                updateCartBadge();
            });
        });

        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const cart = getCart();
                const idx = parseInt(btn.dataset.index);
                cart.splice(idx, 1);
                saveCart(cart);
                renderCart();
                updateCartBadge();
            });
        });
    }

    // Open/close cart
    cartIconBtn.addEventListener('click', () => {
        renderCart();
        cartOverlay.classList.add('show');
    });

    cartClose.addEventListener('click', () => {
        cartOverlay.classList.remove('show');
    });

    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) cartOverlay.classList.remove('show');
    });

    // Clear cart
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Clear all items from cart?')) {
            saveCart([]);
            renderCart();
            updateCartBadge();
        }
    });

    // Add to Cart from product cards
    const addCartButtons = document.querySelectorAll('.btn-add-cart');
    addCartButtons.forEach((button, index) => {
        // Remove old event listeners by cloning
        const newBtn = button.cloneNode(true);
        button.parentNode.replaceChild(newBtn, button);
        
        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const products = getProductCatalog();
            const product = products[index];
            if (!product) return;
            
            WildballAPI.addToCart(product);
            updateCartBadge();

            // Animate button
            newBtn.textContent = '✓ Added!';
            newBtn.style.background = '#27ae60';
            setTimeout(() => {
                newBtn.textContent = 'Add to Cart';
                newBtn.style.background = '';
            }, 1500);
        });
    });

    // Initialize badge
    updateCartBadge();

    // ==================== BUY NOW ====================
    const buyNowButtons = document.querySelectorAll('.btn-buy-now');
    buyNowButtons.forEach((button, index) => {
        const newBtn = button.cloneNode(true);
        button.parentNode.replaceChild(newBtn, button);

        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const products = getProductCatalog();
            const product = products[index];
            if (!product) return;

            // Clear cart and add only this product
            saveCart([{
                productId: product._id || product.id,
                name: product.name,
                price: product.price,
                emoji: product.emoji,
                qty: 1
            }]);
            updateCartBadge();

            // Go straight to checkout
            openCheckout();
        });
    });

    // ==================== CHECKOUT ====================
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    const checkoutClose = document.getElementById('checkoutClose');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const orderSuccessModal = document.getElementById('orderSuccessModal');
    const successCloseBtn = document.getElementById('successCloseBtn');

    checkoutBtn.addEventListener('click', () => {
        cartOverlay.classList.remove('show');
        openCheckout();
    });

    async function openCheckout() {
        const cart = getCart();
        if (cart.length === 0) return;

        const currentUser = WildballAPI.getCurrentUser();
        const isGuest = !currentUser;
        let phone = '';
        let address = '';
        let email = '';

        // Show/hide email field based on guest status
        const emailGroup = document.getElementById('checkoutEmailGroup');
        if (emailGroup) {
            emailGroup.style.display = isGuest ? 'block' : 'none';
        }

        if (!isGuest) {
            try {
                const profileRes = await WildballAPI.getProfile();
                if (profileRes.success) {
                    phone = profileRes.user.phone || '';
                    address = profileRes.user.address || '';
                    email = profileRes.user.email || '';
                }
            } catch (err) { /* use defaults */ }
        }

        // Pre-fill
        document.getElementById('checkoutName').value = currentUser?.name || '';
        document.getElementById('checkoutPhone').value = phone;
        document.getElementById('checkoutAddress').value = address;
        const emailInput = document.getElementById('checkoutEmail');
        if (emailInput) emailInput.value = email;

        // Order items
        const orderItemsEl = document.getElementById('checkoutOrderItems');
        orderItemsEl.innerHTML = '';
        let subtotal = 0;
        cart.forEach(item => {
            subtotal += item.price * item.qty;
            const div = document.createElement('div');
            div.className = 'checkout-order-item';
            div.innerHTML = `<span>${item.emoji} ${item.name} x${item.qty}</span><span>$${(item.price * item.qty).toFixed(2)}</span>`;
            orderItemsEl.appendChild(div);
        });

        const tax = subtotal * 0.05;
        const grand = subtotal + tax;
        document.getElementById('checkoutSubtotal').textContent = '$' + subtotal.toFixed(2);
        document.getElementById('checkoutTax').textContent = '$' + tax.toFixed(2);
        document.getElementById('checkoutTotal').textContent = '$' + grand.toFixed(2);

        checkoutOverlay.style.display = 'flex';
    }

    checkoutClose.addEventListener('click', () => {
        checkoutOverlay.style.display = 'none';
    });

    checkoutOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutOverlay) checkoutOverlay.style.display = 'none';
    });

    // Place Order
    placeOrderBtn.addEventListener('click', async () => {
        const name = document.getElementById('checkoutName').value.trim();
        const phone = document.getElementById('checkoutPhone').value.trim();
        const address = document.getElementById('checkoutAddress').value.trim();
        const city = document.getElementById('checkoutCity').value.trim();
        const zip = document.getElementById('checkoutZip').value.trim();
        const payment = document.querySelector('input[name="payment"]:checked').value;
        const emailInput = document.getElementById('checkoutEmail');
        const email = emailInput ? emailInput.value.trim() : '';
        const isGuest = !WildballAPI.isLoggedIn();

        if (!name || !phone || !address) {
            alert('Please fill in Name, Phone and Address!');
            return;
        }

        // Guest must provide email
        if (isGuest && !email) {
            alert('Please enter your email address!');
            return;
        }
        if (isGuest && !/^\S+@\S+\.\S+$/.test(email)) {
            alert('Please enter a valid email address!');
            return;
        }

        const cart = getCart();
        const paymentLabels = { cod: 'Cash on Delivery', bkash: 'bKash', card: 'Credit/Debit Card' };
        const fullAddress = `${address}${city ? ', ' + city : ''}${zip ? ' - ' + zip : ''}`;

        try {
            const orderData = {
                name: name,
                phone: phone,
                address: fullAddress,
                items: cart.map(i => ({ productId: i.productId, name: i.name, price: i.price, qty: i.qty })),
                payment: paymentLabels[payment] || payment
            };

            let result;
            if (isGuest) {
                orderData.email = email;
                result = await WildballAPI.placeGuestOrder(orderData);
            } else {
                result = await WildballAPI.placeOrder(orderData);
            }

            if (!result.success) {
                alert(result.message || 'Failed to place order.');
                return;
            }

            const order = result.order;
            const invoice = result.invoice;

            // Clear cart
            WildballAPI.clearCart();
            updateCartBadge();

            // Close checkout, show success
            checkoutOverlay.style.display = 'none';

            document.getElementById('successDetails').innerHTML = `
                <p><strong>Order ID:</strong> #${order.orderId || order._id}</p>
                <p><strong>Total:</strong> $${order.total}</p>
                <p><strong>Payment:</strong> ${order.payment}</p>
                <p><strong>Shipping to:</strong> ${order.address || fullAddress}</p>
                ${invoice ? `<p style="margin-top:10px;"><strong>Invoice:</strong> ${invoice.invoiceId}</p>` : ''}
            `;
            orderSuccessModal.style.display = 'flex';

            // Auto-download the invoice PDF
            if (invoice && window.downloadInvoicePDF) {
                setTimeout(() => {
                    window.downloadInvoicePDF(invoice);
                }, 1000);
            }
        } catch (err) {
            alert('Failed to place order. Please try again.');
        }
    });

    successCloseBtn.addEventListener('click', () => {
        orderSuccessModal.style.display = 'none';
    });

    orderSuccessModal.addEventListener('click', (e) => {
        if (e.target === orderSuccessModal) orderSuccessModal.style.display = 'none';
    });

    console.log('Cart & checkout system initialized.');

    } catch (cartError) {
        console.error('Cart system error:', cartError);
    }
})();
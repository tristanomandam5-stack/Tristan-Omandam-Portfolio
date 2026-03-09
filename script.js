// --- Background Animation Generator ---
function createBackgroundElements() {
    const body = document.body;
    const particleCount = 15;
    const lineCount = 5;
    const geoCount = 5;

    // Create floating particles
    for (let i = 0; i < particleCount; i++) {
        const el = document.createElement('div');
        el.classList.add('bg-particle');
        const size = Math.random() * 4 + 2;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * 100}vw`;
        el.style.animationDuration = `${Math.random() * 15 + 10}s`;
        el.style.animationDelay = `${Math.random() * 10}s`;
        body.appendChild(el);
    }

    // Create floating lines
    for (let i = 0; i < lineCount; i++) {
        const el = document.createElement('div');
        el.classList.add('bg-line');
        const width = Math.random() * 100 + 50;
        el.style.width = `${width}px`;
        el.style.top = `${Math.random() * 100}vh`;
        el.style.animationDuration = `${Math.random() * 10 + 15}s`;
        el.style.animationDelay = `${Math.random() * 5}s`;
        body.appendChild(el);
    }

    // Create geometric shapes
    for (let i = 0; i < geoCount; i++) {
        const el = document.createElement('div');
        el.classList.add('bg-geo');
        const size = Math.random() * 30 + 10;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * 100}vw`;
        el.style.top = `${Math.random() * 100}vh`;
        if (Math.random() > 0.5) el.style.borderRadius = '50%';
        el.style.animationDuration = `${Math.random() * 20 + 20}s`;
        el.style.animationDelay = `${Math.random() * 10}s`;
        body.appendChild(el);
    }
}

// Run generator
createBackgroundElements();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking links
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Intersection Observer for Reveal Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Animate skill bars
            if (entry.target.closest('#techSkills') || entry.target.id === 'techSkills') {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const width = bar.dataset.width;
                    bar.style.transform = `scaleX(${width / 100})`;
                    bar.classList.add('animate');
                });
            }
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
    revealObserver.observe(el);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handling
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    
    btn.textContent = 'Sending...';
    btn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        btn.textContent = 'Message Sent!';
        btn.style.borderColor = '#4ade80';
        btn.style.color = '#4ade80';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.borderColor = '';
            btn.style.color = '';
            btn.disabled = false;
            this.reset();
        }, 2000);
    }, 1500);
});

// Parallax effect on scroll for orbs
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const orb1 = document.querySelector('.orb-1');
            const orb2 = document.querySelector('.orb-2');
            
            if (orb1 && orb2) {
                orb1.style.transform = `translate(${scrolled * 0.05}px, ${scrolled * -0.02}px)`;
                orb2.style.transform = `translate(${scrolled * -0.03}px, ${scrolled * 0.02}px)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Navbar background on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(15, 15, 15, 0.95)';
    } else {
        nav.style.background = 'rgba(15, 15, 15, 0.8)';
    }
});


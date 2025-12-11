// ===================================
// MAIN.JS - Core JavaScript Functions
// ===================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize all core functions
function initializeApp() {
    createParticles();
    initThemeToggle();
    initScrollAnimations();
    initTestimonialCarousel();
    initLogoEasterEgg();
    initNewsletterForm();
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        // Random color (cyan or pink)
        const colors = ['#00f0ff', '#ff10f0', '#39ff14'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        particlesContainer.appendChild(particle);
    }
}

// Theme toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Save preference
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            showToast('Mode Terang Aktif ☀️', 'success');
        } else {
            localStorage.setItem('theme', 'dark');
            showToast('Mode Gelap Aktif 🌙', 'success');
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// Testimonial carousel
function initTestimonialCarousel() {
    const carousel = document.getElementById('testimonialCarousel');
    const testimonials = carousel.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoPlayInterval;
    
    function showSlide(index) {
        // Remove active class from all
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        // Add active class to current
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoPlay();
            startAutoPlay();
        });
    });
    
    // Start autoplay
    startAutoPlay();
    
    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
}

// Logo Easter Egg - Click for confetti
function initLogoEasterEgg() {
    const logo = document.getElementById('logoContainer');
    const clover = logo.querySelector('.clover');
    
    logo.addEventListener('click', () => {
        // Add wave animation
        clover.classList.add('clover-wave');
        
        // Remove animation class after it's done
        setTimeout(() => {
            clover.classList.remove('clover-wave');
        }, 1500);
        
        // Create confetti
        createConfetti();
        
        // Show easter egg message
        showToast('🍀 Kamu menemukan Easter Egg! 🎉', 'success');
    });
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#6366f1', '#a855f7', '#10b981', '#ff10f0', '#00f0ff', '#ffe66d'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        container.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}

// Newsletter form handler
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    const input = form.querySelector('.newsletter-input');
    const button = form.querySelector('.newsletter-button');
    
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        
        if (!email) {
            showToast('Masukkan email Anda!', 'warning');
            input.focus();
            return;
        }
        
        if (!isValidEmail(email)) {
            showToast('Format email tidak valid!', 'error');
            input.focus();
            return;
        }
        
        // Simulate subscription
        button.textContent = 'Loading...';
        button.disabled = true;
        
        setTimeout(() => {
            showToast('Berhasil subscribe! Check email Anda 📧', 'success');
            input.value = '';
            button.textContent = 'Subscribe 📧';
            button.disabled = false;
        }, 1500);
    });
    
    // Enter key support
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            button.click();
        }
    });
}

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Toast notification system
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.4s ease reverse';
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

// Smooth scroll for CTA button
document.querySelector('.cta-button')?.addEventListener('click', () => {
    const partnerSection = document.querySelector('.partner-groups');
    partnerSection.scrollIntoView({ behavior: 'smooth' });
});

// Add hover glow effect to social links
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Console Easter Egg
console.log('%c🍀 CloverOtaku Entertainment', 'font-size: 24px; font-weight: bold; color: #10b981;');
console.log('%cSelamat datang di console! Kamu developer ya? 👨‍💻', 'font-size: 14px; color: #6366f1;');
console.log('%cJoin komunitas kami dan mari berkarya bersama! 🚀', 'font-size: 14px; color: #a855f7;');
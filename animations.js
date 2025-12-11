// ===================================
// ANIMATIONS.JS - Advanced Animations
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initAdvancedAnimations();
});

function initAdvancedAnimations() {
    initParallaxEffect();
    initMusicVisualizer();
    initCardHoverEffects();
    initTypingEffect();
    initGalleryLightbox();
    initProgressBars();
}

// Parallax scrolling effect
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Hero parallax
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Particles parallax
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.2;
            particle.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Music visualizer animation
function initMusicVisualizer() {
    const visualizers = document.querySelectorAll('.music-visualizer');
    
    visualizers.forEach(visualizer => {
        const bars = visualizer.querySelectorAll('.bar');
        
        // Randomize bar heights continuously
        setInterval(() => {
            bars.forEach(bar => {
                const randomHeight = Math.random() * 60 + 20;
                bar.style.height = randomHeight + 'px';
            });
        }, 300);
    });
}

// Enhanced card hover effects
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.partner-card, .feature-card, .mission-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-10px)
                scale(1.02)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// Typing effect for testimonials
function initTypingEffect() {
    const testimonialTexts = document.querySelectorAll('.testimonial-text');
    
    testimonialTexts.forEach(text => {
        const originalText = text.textContent;
        
        // Observe when testimonial becomes active
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.target.parentElement.classList.contains('active')) {
                    typeText(text, originalText);
                }
            });
        });
        
        observer.observe(text.parentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    });
}

function typeText(element, text, speed = 30) {
    element.textContent = '';
    let i = 0;
    
    const typing = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
        }
    }, speed);
}

// Gallery lightbox functionality
function initGalleryLightbox() {
    const artItems = document.querySelectorAll('.art-item, .photo-item');
    
    artItems.forEach(item => {
        item.addEventListener('click', () => {
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox active';
            
            const content = document.createElement('div');
            content.className = 'lightbox-content';
            content.textContent = item.textContent;
            content.style.fontSize = '10rem';
            content.style.background = 'rgba(255, 255, 255, 0.1)';
            content.style.padding = '3rem';
            content.style.borderRadius = '20px';
            
            const closeBtn = document.createElement('span');
            closeBtn.className = 'lightbox-close';
            closeBtn.innerHTML = '&times;';
            closeBtn.onclick = () => lightbox.remove();
            
            lightbox.appendChild(closeBtn);
            lightbox.appendChild(content);
            document.body.appendChild(lightbox);
            
            // Close on background click
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            });
            
            // Close on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    lightbox.remove();
                }
            });
        });
    });
}

// Progress bars animation
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.dataset.progress || 75;
                entry.target.style.width = progress + '%';
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Smooth scroll reveal for sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// Magnetic button effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.cta-button, .join-button');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

initMagneticButtons();

// Cursor trail effect (optional - can be disabled for performance)
let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    // Create cursor dot
    const dot = document.createElement('div');
    dot.style.position = 'fixed';
    dot.style.width = '8px';
    dot.style.height = '8px';
    dot.style.background = 'rgba(99, 102, 241, 0.5)';
    dot.style.borderRadius = '50%';
    dot.style.pointerEvents = 'none';
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    dot.style.zIndex = '9999';
    dot.style.transition = 'opacity 0.5s ease';
    
    document.body.appendChild(dot);
    cursorTrail.push(dot);
    
    // Fade out and remove old dots
    if (cursorTrail.length > maxTrailLength) {
        const oldDot = cursorTrail.shift();
        oldDot.style.opacity = '0';
        setTimeout(() => oldDot.remove(), 500);
    }
});

// Badge pulse animation on scroll
const badges = document.querySelectorAll('.badge');
const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'bounce 2s ease-in-out infinite';
        }
    });
}, { threshold: 0.5 });

badges.forEach(badge => badgeObserver.observe(badge));

// Live feed auto-update simulation
function simulateLiveFeed() {
    const feeds = document.querySelectorAll('.live-feed');
    const feedMessages = [
        '🎨 Artwork baru dari member!',
        '🎵 Playlist update: Lo-fi Beats',
        '📸 Foto langit spektakuler!',
        '⭐ Member baru bergabung!',
        '🏆 Challenge winner announced!',
        '🎭 Fan art contest dimulai!',
        '🎼 OST recommendation: Your Name',
        '🌅 Golden hour photography tips'
    ];
    
    feeds.forEach(feed => {
        setInterval(() => {
            const items = feed.querySelectorAll('.feed-item');
            if (items.length > 0) {
                // Remove first item
                items[0].style.animation = 'slideIn 0.5s ease reverse';
                setTimeout(() => items[0].remove(), 500);
                
                // Add new item
                const newItem = document.createElement('div');
                newItem.className = 'feed-item';
                newItem.textContent = feedMessages[Math.floor(Math.random() * feedMessages.length)];
                newItem.style.animation = 'slideIn 0.5s ease';
                feed.appendChild(newItem);
            }
        }, 8000);
    });
}

simulateLiveFeed();

// Neon text effect on scroll
const neonTexts = document.querySelectorAll('.section-title');
const neonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('neon-text');
        }
    });
}, { threshold: 0.5 });

neonTexts.forEach(text => neonObserver.observe(text));
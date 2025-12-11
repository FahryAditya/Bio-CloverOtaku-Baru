// ===================================
// INTERACTIONS.JS - Interactive Features
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initInteractiveFeatures();
});

function initInteractiveFeatures() {
    initQuizModal();
    initAchievementSystem();
    initShareButtons();
    initTooltips();
    initKeyboardShortcuts();
}

// Quiz Modal System
function initQuizModal() {
    const modal = document.getElementById('quizModal');
    const openBtn = document.getElementById('quizButton');
    const closeBtn = document.getElementById('modalClose');
    
    const quizData = [
        {
            question: 'Siapa karakter utama di Naruto?',
            options: ['Naruto Uzumaki', 'Sasuke Uchiha', 'Sakura Haruno', 'Kakashi Hatake'],
            correct: 0
        },
        {
            question: 'Studio anime yang membuat Demon Slayer?',
            options: ['Kyoto Animation', 'MAPPA', 'Ufotable', 'Bones'],
            correct: 2
        },
        {
            question: 'Tahun rilis anime Your Name (Kimi no Na wa)?',
            options: ['2014', '2015', '2016', '2017'],
            correct: 2
        },
        {
            question: 'Jumlah episode One Piece lebih dari?',
            options: ['500', '700', '900', '1100'],
            correct: 3
        },
        {
            question: 'Genre anime Attack on Titan?',
            options: ['Romance', 'Action/Dark Fantasy', 'Comedy', 'Slice of Life'],
            correct: 1
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    
    openBtn?.addEventListener('click', () => {
        modal.classList.add('active');
        currentQuestion = 0;
        score = 0;
        loadQuestion();
    });
    
    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Close on background click
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
    
    function loadQuestion() {
        if (currentQuestion >= quizData.length) {
            showQuizResults();
            return;
        }
        
        const quiz = quizData[currentQuestion];
        const content = document.getElementById('quizContent');
        
        content.innerHTML = `
            <p class="quiz-question">Pertanyaan ${currentQuestion + 1}/${quizData.length}: ${quiz.question}</p>
            <div class="quiz-options">
                ${quiz.options.map((option, index) => `
                    <button class="quiz-option" data-index="${index}">${option}</button>
                `).join('')}
            </div>
        `;
        
        // Add click handlers to options
        content.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => checkAnswer(parseInt(btn.dataset.index)));
        });
    }
    
    function checkAnswer(selectedIndex) {
        const quiz = quizData[currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        
        // Disable all options
        options.forEach(opt => opt.style.pointerEvents = 'none');
        
        if (selectedIndex === quiz.correct) {
            options[selectedIndex].classList.add('correct');
            score++;
            playSound('correct');
        } else {
            options[selectedIndex].classList.add('wrong');
            options[quiz.correct].classList.add('correct');
            playSound('wrong');
        }
        
        // Next question after delay
        setTimeout(() => {
            currentQuestion++;
            loadQuestion();
        }, 1500);
    }
    
    function showQuizResults() {
        const content = document.getElementById('quizContent');
        const percentage = (score / quizData.length) * 100;
        
        let message = '';
        let badge = '';
        
        if (percentage >= 80) {
            message = 'Luar biasa! Kamu adalah Otaku sejati! 🏆';
            badge = '🥇 Legendary Otaku';
        } else if (percentage >= 60) {
            message = 'Bagus! Pengetahuan anime kamu solid! 🌟';
            badge = '🥈 Master Otaku';
        } else {
            message = 'Tidak buruk! Terus nonton anime ya! 📺';
            badge = '🥉 Otaku Pemula';
        }
        
        content.innerHTML = `
            <div style="text-align: center;">
                <h3 style="font-size: 2rem; margin-bottom: 1rem;">Quiz Selesai!</h3>
                <p style="font-size: 3rem; margin: 1rem 0;">${score}/${quizData.length}</p>
                <p style="font-size: 1.3rem; margin: 1rem 0; color: var(--neon-cyan);">${message}</p>
                <div style="margin: 2rem 0;">
                    <span class="badge" style="font-size: 1.2rem; padding: 1rem 2rem;">${badge}</span>
                </div>
                <button class="quiz-button" onclick="location.reload()">Main Lagi</button>
            </div>
        `;
        
        // Achievement unlocked
        unlockAchievement(badge);
    }
}

// Achievement System
function initAchievementSystem() {
    const achievements = getAchievements();
    
    // Display achievements if any
    if (achievements.length > 0) {
        console.log('🏆 Achievement yang telah dibuka:', achievements);
    }
}

function getAchievements() {
    const stored = localStorage.getItem('clover_achievements');
    return stored ? JSON.parse(stored) : [];
}

function unlockAchievement(achievement) {
    const achievements = getAchievements();
    
    if (!achievements.includes(achievement)) {
        achievements.push(achievement);
        localStorage.setItem('clover_achievements', JSON.stringify(achievements));
        
        // Show achievement notification
        showAchievementNotification(achievement);
    }
}

function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'toast success';
    notification.innerHTML = `
        <strong>🏆 Achievement Unlocked!</strong><br>
        ${achievement}
    `;
    
    document.body.appendChild(notification);
    
    // Confetti effect
    createConfettiEffect();
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.4s ease reverse';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

function createConfettiEffect() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#6366f1', '#a855f7', '#10b981', '#ff10f0', '#00f0ff'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.3 + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Share buttons
function initShareButtons() {
    // Add share buttons to partner cards
    const partnerCards = document.querySelectorAll('.partner-card');
    
    partnerCards.forEach(card => {
        const shareBtn = document.createElement('button');
        shareBtn.className = 'share-button';
        shareBtn.innerHTML = '📤 Share';
        shareBtn.style.cssText = `
            position: absolute;
            top: 1rem;
            right: 1rem;
            padding: 0.5rem 1rem;
            background: rgba(99, 102, 241, 0.3);
            border: 2px solid var(--primary);
            border-radius: 50px;
            color: white;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
        `;
        
        shareBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const cardTitle = card.querySelector('h3').textContent;
            shareContent(cardTitle, window.location.href);
        });
        
        card.style.position = 'relative';
        card.appendChild(shareBtn);
    });
}

function shareContent(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out ${title} di CloverOtaku Entertainment!`,
            url: url
        }).then(() => {
            showToast('Berhasil dibagikan! 🎉', 'success');
        }).catch(() => {
            copyToClipboard(url);
        });
    } else {
        copyToClipboard(url);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Link disalin ke clipboard! 📋', 'success');
    });
}

// Tooltips
function initTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    
    elements.forEach(el => {
        el.classList.add('tooltip');
    });
}

// Keyboard shortcuts
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K = Open Quiz
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('quizButton')?.click();
        }
        
        // Ctrl/Cmd + D = Toggle Dark Mode
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            document.getElementById('themeToggle')?.click();
        }
        
        // Ctrl/Cmd + H = Scroll to top
        if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Log shortcuts on console
    console.log('⌨️ Keyboard Shortcuts:');
    console.log('Ctrl/Cmd + K : Open Quiz');
    console.log('Ctrl/Cmd + D : Toggle Dark/Light Mode');
    console.log('Ctrl/Cmd + H : Scroll to Top');
}

// Sound effects (simple beep using Web Audio API)
function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'correct') {
        oscillator.frequency.value = 800;
        gainNode.gain.value = 0.1;
    } else {
        oscillator.frequency.value = 200;
        gainNode.gain.value = 0.05;
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Join button analytics (simulate)
document.querySelectorAll('.join-button').forEach(btn => {
    btn.addEventListener('click', function() {
        const groupName = this.closest('.partner-card').querySelector('h3').textContent;
        console.log(`📊 User clicked: ${groupName}`);
        
        // Show feedback
        showToast(`Mengarahkan ke ${groupName}... 🚀`, 'success');
    });
});

// Lazy loading images (if we add real images later)
function initLazyLoading() {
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

initLazyLoading();

// Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '⬆️';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--gradient-primary);
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Performance monitoring
const performanceData = {
    pageLoadTime: 0,
    interactions: 0
};

window.addEventListener('load', () => {
    performanceData.pageLoadTime = performance.now();
    console.log(`⚡ Page loaded in ${performanceData.pageLoadTime.toFixed(2)}ms`);
});

// Track interactions
document.addEventListener('click', () => {
    performanceData.interactions++;
});

// Helper function for toast (if not already defined in main.js)
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.4s ease reverse';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
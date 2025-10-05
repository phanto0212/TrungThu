// DOM Elements
const makeWishBtn = document.getElementById('makeWish');
const wishInput = document.getElementById('wishInput');
const wishDisplay = document.getElementById('wishDisplay');
const giftBox = document.getElementById('giftBox');
const giftContent = document.getElementById('giftContent');
const giftLid = document.querySelector('.gift-lid');
const playBtn = document.getElementById('playBtn');
const songTitle = document.getElementById('songTitle');
const musicBars = document.querySelectorAll('.bar');
const moonPhases = document.querySelectorAll('.phase');
const backgroundMusic = document.getElementById('backgroundMusic');

// State variables
let isGiftOpened = false;
let isMusicPlaying = true; // Nhạc tự động phát
let currentPhase = 0;

/* 
Website Trung Thu hoàn chỉnh với nhạc nền tự động! 🎵

TÍNH NĂNG NHẠC:
- Nhạc nền từ file "nhac.mp3" tự động phát khi vào trang
- Nút "Tạm Dừng/Phát Nhạc" để điều khiển
- Âm lượng mặc định 50%
- Nhạc lặp lại liên tục (loop)

ĐIỀU KHIỂN:
- Nhấn nút music player để tạm dừng/phát
- Một số trình duyệt có thể chặn autoplay, cần nhấn vào trang để kích hoạt nhạc

GIFT BOX:
- Nhấn vào hộp quà để mở/đóng
- Có nhiều cách backup nếu không hoạt động

Giờ nhấn vào thẻ kỷ niệm chỉ hiện thông báo và hiệu ứng trái tim thôi! 💕
*/0;

// Romantic messages for different occasions
const romanticMessages = [
    "Em là ánh trăng dịu dàng trong đêm tối của anh 🌙",
    "Tình yêu anh dành cho em tròn đầy như trăng rằm 💕",
    "Em ngọt ngào hơn cả bánh trung thu 🥮",
    "Mỗi đêm trăng, anh lại nhớ em nhiều hơn ⭐",
    "Em là món quà trung thu đẹp nhất anh từng có 🎁"
];

// Songs for the music player
const songs = [
    "Tình Ca Trăng Rằm",
    "Đêm Trung Thu",
    "Bánh Trung Thu Tình Yêu",
    "Ánh Trăng Nói Hộ Lòng Tôi",
    "Gặp Em Đêm Trung Thu"
];

let currentSong = 0;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
    initializeMusic();
    showWelcomeMessage();
    startBackgroundAnimations();
});

// Backup music initialization on window load
window.addEventListener('load', function() {
    setTimeout(() => {
        if (!isMusicPlaying) {
            console.log('Attempting backup music initialization...');
            attemptAutoplay();
        }
    }, 1000);
});

// Setup event listeners
function setupEventListeners() {
    // Wish functionality
    makeWishBtn.addEventListener('click', handleWish);
    wishInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleWish();
        }
    });

    // Gift box functionality
    if (giftBox) {
        giftBox.addEventListener('click', toggleGift);
        console.log('Gift box event listener added successfully');
    } else {
        console.error('Gift box element not found!');
    }

    // Music player functionality
    playBtn.addEventListener('click', toggleMusic);

    // Moon phases functionality
    moonPhases.forEach((phase, index) => {
        phase.addEventListener('click', () => {
            selectPhase(index);
        });
    });

    // Memory cards functionality
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            showMemoryMessage(index);
        });
    });



    // Add floating hearts on click
    document.addEventListener('click', createFloatingHeart);
    
    // Keyboard shortcuts for music control
    document.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            toggleMusic();
        } else if (e.key === '+' || e.key === '=') {
            e.preventDefault();
            increaseVolume();
        } else if (e.key === '-') {
            e.preventDefault();
            decreaseVolume();
        }
    });
}

// Handle wish submission
function handleWish() {
    const wish = wishInput.value.trim();
    if (wish) {
        displayWish(wish);
        wishInput.value = '';
        createFireworks();
    } else {
        showNotification('Hãy viết điều ước của em đi! 💫');
    }
}

// Display wish with animation
function displayWish(wish) {
    wishDisplay.innerHTML = `
        <div class="wish-content">
            <h4>💫 Điều ước của em:</h4>
            <p>Anh biết ngay là vợ muốn cao 1m51 mà! 😆 Nhưng thôi, 1m49,5 cho dễ thương, cao thêm là hết được gọi ‘bé yêu’ mà thành ‘chị đại’ luôn đó nha! 🤭</p>
            <small>— Yêu em nhiều lắm! ❤️</small>
        </div>
    `;
    
    wishDisplay.style.animation = 'none';
    setTimeout(() => {
        wishDisplay.style.animation = 'wishAppear 0.8s ease-out';
    }, 10);
    
    // Add some romantic response
    setTimeout(() => {
        const randomMessage = romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
        showNotification(randomMessage);
    }, 2000);
}

// Toggle gift box
function toggleGift() {
    console.log('Gift box clicked! Current state:', isGiftOpened);
    if (!isGiftOpened) {
        openGift();
    } else {
        closeGift();
    }
}

// Open gift animation
function openGift() {
    console.log('Opening gift...');
    const giftLid = document.querySelector('.gift-lid');
    const giftContent = document.getElementById('giftContent');
    
    console.log('Gift lid found:', giftLid);
    console.log('Gift content found:', giftContent);
    
    if (giftLid) {
        giftLid.style.transform = 'translateX(-50%) translateY(-30px) rotateZ(-15deg)';
        console.log('Gift lid animated');
    }
    
    if (giftContent) {
        giftContent.classList.add('show');
        giftContent.style.display = 'block';
        giftContent.style.maxHeight = '500px';
        console.log('Gift content shown, classes:', giftContent.classList.toString());
    }
    
    isGiftOpened = true;
    
    // Create celebration effect
    createCelebration();
    
    setTimeout(() => {
        showNotification('Món quà đặc biệt dành riêng cho em! 🎁💕');
    }, 1000);
}

// Close gift
function closeGift() {
    console.log('Closing gift...');
    const giftLid = document.querySelector('.gift-lid');
    const giftContent = document.getElementById('giftContent');
    
    if (giftLid) {
        giftLid.style.transform = 'translateX(-50%) translateY(0) rotateZ(0)';
    }
    
    if (giftContent) {
        giftContent.classList.remove('show');
    }
    
    isGiftOpened = false;
}

// Initialize music
function initializeMusic() {
    if (backgroundMusic) {
        // Set properties first
        backgroundMusic.volume = 0.5;
        backgroundMusic.loop = true;
        backgroundMusic.preload = 'auto';
        
        // Multiple attempts to ensure music plays
        attemptAutoplay();
        
        // Fallback: try again after short delay
        setTimeout(attemptAutoplay, 500);
        setTimeout(attemptAutoplay, 1000);
        
        // Listen for any user interaction to enable music
        document.addEventListener('click', enableMusic, { once: false });
        document.addEventListener('keydown', enableMusic, { once: false });
        document.addEventListener('touchstart', enableMusic, { once: false });
        document.addEventListener('mousemove', enableMusic, { once: true });
        document.addEventListener('scroll', enableMusic, { once: true });
    }
}

// Attempt to autoplay
function attemptAutoplay() {
    if (backgroundMusic && !isMusicPlaying) {
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Nhạc đã phát thành công
                isMusicPlaying = true;
                updateMusicUI();
                startMusicAnimation();
                console.log('🎵 Music started successfully!');
                setTimeout(() => {
                    showNotification('🎵 Nhạc nền đã tự động phát! Enjoy! 💕');
                }, 2000);
            }).catch(error => {
                // Autoplay bị chặn
                console.log('Autoplay prevented, waiting for user interaction:', error);
            });
        }
    }
}

// Enable music after user interaction
function enableMusic() {
    if (backgroundMusic && !isMusicPlaying) {
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            updateMusicUI();
            startMusicAnimation();
            showNotification('🎵 Nhạc đã bắt đầu phát! 💕');
            console.log('🎵 Music enabled by user interaction!');
        }).catch(error => {
            console.log('Failed to enable music:', error);
        });
    }
}

// Toggle music player
function toggleMusic() {
    if (backgroundMusic) {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            isMusicPlaying = false;
            stopMusicAnimation();
            showNotification('🎵 Đã tạm dừng nhạc');
        } else {
            backgroundMusic.play().then(() => {
                isMusicPlaying = true;
                startMusicAnimation();
                showNotification('🎵 Tiếp tục phát nhạc! 💕');
            });
        }
        updateMusicUI();
    }
}

// Update music UI
function updateMusicUI() {
    if (isMusicPlaying) {
        playBtn.textContent = '🔊 Đang Phát Nhạc';
        playBtn.style.background = 'linear-gradient(45deg, #4caf50, #8bc34a)';
        songTitle.textContent = 'Nhạc Trung Thu Tình Yêu ♪';
    } else {
        playBtn.textContent = '🔇 Nhấn Để Phát Nhạc';
        playBtn.style.background = 'linear-gradient(45deg, #ff6b6b, #e91e63)';
        songTitle.textContent = 'Nhạc chưa phát';
    }
}

// Start music animation
function startMusicAnimation() {
    musicBars.forEach(bar => {
        bar.style.animationPlayState = 'running';
    });
}

// Stop music animation
function stopMusicAnimation() {
    musicBars.forEach(bar => {
        bar.style.animationPlayState = 'paused';
    });
}

// Volume control functions
function increaseVolume() {
    if (backgroundMusic && backgroundMusic.volume < 1) {
        backgroundMusic.volume = Math.min(1, backgroundMusic.volume + 0.1);
        showNotification(`🔊 Âm lượng: ${Math.round(backgroundMusic.volume * 100)}%`);
    }
}

function decreaseVolume() {
    if (backgroundMusic && backgroundMusic.volume > 0) {
        backgroundMusic.volume = Math.max(0, backgroundMusic.volume - 0.1);
        showNotification(`🔉 Âm lượng: ${Math.round(backgroundMusic.volume * 100)}%`);
    }
}

// Select moon phase
function selectPhase(index) {
    moonPhases.forEach(phase => phase.classList.remove('active'));
    moonPhases[index].classList.add('active');
    currentPhase = index;
    
    const phaseMessages = [
        "Như trăng non, tình yêu ta mới chớm nở 🌑",
        "Tình cảm ngày càng lớn lên như trăng khuyết 🌓",
        "Trái tim ta tròn đầy như trăng rằm 🌕",
        "Kỷ niệm đẹp mãi như ánh trăng thu 🌗"
    ];
    
    showNotification(phaseMessages[index]);
    createMoondustEffect();
}

// Memory data với ảnh đã nhúng sẵn
const memoryData = {
    'first-meet': {
        title: 'Lần Đầu Gặp Nhau 💕',
        description: 'Lần đầu gặp em, tim anh đã biết đây là định mệnh. Khoảnh khắc đó sẽ mãi là điều kỳ diệu nhất trong đời anh.',
        image: 'https://via.placeholder.com/600x400/ff69b4/ffffff?text=Lần+Đầu+Gặp+Nhau+💕+Thay+link+ảnh+thật+vào+đây', 
        message: "Lần đầu gặp em, tim anh đã biết đây là định mệnh 💕"
    },
    'love-day': {
        title: 'Ngày Ta Yêu Nhau 🌹',
        description: 'Ngày ta yêu nhau là ngày hạnh phúc nhất đời anh. Từ hôm đó, cuộc sống anh có thêm ý nghĩa và màu sắc.',
        image: 'https://via.placeholder.com/600x400/e91e63/ffffff?text=Ngày+Ta+Yêu+Nhau+🌹+Thay+link+ảnh+thật+vào+đây',
        message: "Ngày ta yêu nhau, hạnh phúc nhất đời anh 🌹"
    },
    'birthday': {
        title: 'Sinh Nhật Của Em 🎂',
        description: 'Mỗi năm được chúc mừng sinh nhật em là niềm hạnh phúc lớn nhất của anh. Em xứng đáng có tất cả những điều tốt đẹp nhất!',
        image: 'https://via.placeholder.com/600x400/ffd700/000000?text=Sinh+Nhật+Của+Em+🎂+Thay+link+ảnh+thật+vào+đây',
        message: "Sinh nhật em là ngày anh muốn làm em vui nhất 🎂"
    },
    'first-trip': {
        title: 'Chuyến Đi Đầu Tiên 🏖️',
        description: 'Chuyến đi đầu tiên của chúng ta, những kỷ niệm không thể quên. Anh mong sẽ có thêm nhiều chuyến đi cùng em.',
        image: 'https://via.placeholder.com/600x400/00bcd4/ffffff?text=Chuyến+Đi+Đầu+Tiên+🏖️+Thay+link+ảnh+thật+vào+đây',
        message: "Chuyến đi đầu tiên, kỷ niệm không thể quên 🏖️"
    }
};

// Show memory message
function showMemoryMessage(index) {
    const memoryTypes = ['first-meet', 'love-day', 'birthday', 'first-trip'];
    const memoryType = memoryTypes[index];
    const memory = memoryData[memoryType];
    
    showNotification(memory.message);
    createHeartRain();
}



// Show welcome message
function showWelcomeMessage() {
    setTimeout(() => {
        showNotification('Chào em yêu! Anh đã chuẩn bị món quà Trung Thu đặc biệt này 💖');
    }, 2000);
    
    // Check music status after a while
    setTimeout(() => {
        if (!isMusicPlaying) {
            showNotification('🎵 Nhấn vào bất kỳ đâu để phát nhạc nền nhé! 🎶');
        }
    }, 5000);
}

// Show notification
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Create floating heart on click
function createFloatingHeart(e) {
    if (Math.random() > 0.7) { // 30% chance
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['💖', '💕', '💝', '💗'][Math.floor(Math.random() * 4)];
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

// Create fireworks effect
function createFireworks() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.textContent = ['✨', '🎆', '💫', '⭐'][Math.floor(Math.random() * 4)];
            
            document.body.appendChild(firework);
            
            setTimeout(() => {
                firework.remove();
            }, 2000);
        }, i * 200);
    }
}

// Create celebration effect
function createCelebration() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.backgroundColor = ['#ff6b6b', '#ffd700', '#ff69b4', '#00bcd4'][Math.floor(Math.random() * 4)];
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 100);
    }
}

// Create heart rain effect
function createHeartRain() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = ['💖', '💕', '💝'][Math.floor(Math.random() * 3)];
            heart.style.left = Math.random() * window.innerWidth + 'px';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 300);
    }
}

// Create moondust effect
function createMoondustEffect() {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const dust = document.createElement('div');
            dust.className = 'moondust';
            dust.textContent = '✨';
            dust.style.left = Math.random() * window.innerWidth + 'px';
            dust.style.top = Math.random() * window.innerHeight + 'px';
            
            document.body.appendChild(dust);
            
            setTimeout(() => {
                dust.remove();
            }, 3000);
        }, i * 150);
    }
}

// Initialize animations
function initializeAnimations() {
    // Add CSS for dynamic elements
    const dynamicStyles = document.createElement('style');
    dynamicStyles.textContent = `
        .notification {
            position: fixed;
            top: 30px;
            right: 30px;
            background: linear-gradient(45deg, rgba(255, 107, 107, 0.95), rgba(255, 215, 0, 0.95));
            color: white;
            padding: 20px 25px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 300px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .notification.show {
            transform: translateX(0);
            opacity: 1;
        }
        
        .notification-content p {
            margin: 0;
            font-size: 1rem;
            line-height: 1.4;
            text-align: center;
        }
        
        .floating-heart {
            position: fixed;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            animation: floatHeart 3s ease-out forwards;
        }
        
        @keyframes floatHeart {
            0% {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) scale(0.5);
                opacity: 0;
            }
        }
        
        .firework {
            position: fixed;
            font-size: 2rem;
            pointer-events: none;
            z-index: 1000;
            animation: fireworkExplode 2s ease-out forwards;
        }
        
        @keyframes fireworkExplode {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.5) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0.5) rotate(360deg);
                opacity: 0;
            }
        }
        
        .confetti {
            position: fixed;
            width: 10px;
            height: 10px;
            pointer-events: none;
            z-index: 1000;
            top: -10px;
            animation: confettiFall 3s ease-out forwards;
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(-100vh) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        .heart-rain {
            position: fixed;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            top: -50px;
            animation: heartFall 4s ease-out forwards;
        }
        
        @keyframes heartFall {
            0% {
                transform: translateY(-100px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        .moondust {
            position: fixed;
            font-size: 1rem;
            pointer-events: none;
            z-index: 1000;
            animation: moondustFloat 3s ease-out forwards;
        }
        
        @keyframes moondustFloat {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.2) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        .wish-content h4 {
            color: #ffd700;
            font-family: 'Dancing Script', cursive;
            font-size: 1.3rem;
            margin-bottom: 10px;
        }
        
        .wish-content p {
            font-size: 1.1rem;
            color: #fff;
            margin-bottom: 10px;
            font-style: italic;
        }
        
        .wish-content small {
            color: #ffeb3b;
            font-size: 0.9rem;
        }
        
        @keyframes wishAppear {
            0% {
                transform: scale(0.8) translateY(20px);
                opacity: 0;
            }
            100% {
                transform: scale(1) translateY(0);
                opacity: 1;
            }
        }
        
        @media (max-width: 768px) {
            .notification {
                top: 20px;
                right: 20px;
                left: 20px;
                max-width: none;
            }
        }
    `;
    
    document.head.appendChild(dynamicStyles);
}

// Start background animations
function startBackgroundAnimations() {
    // Animate moon phases automatically
    setInterval(() => {
        if (!document.querySelector('.phase.active')) {
            const randomPhase = Math.floor(Math.random() * moonPhases.length);
            selectPhase(randomPhase);
        }
    }, 10000);
    
    // Random romantic notifications
    const romanticInterval = setInterval(() => {
        if (Math.random() > 0.8) { // 20% chance every interval
            const randomMessage = romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
            showNotification(randomMessage);
        }
    }, 15000);
    
    // Create ambient effects
    setInterval(() => {
        if (Math.random() > 0.7) {
            createMoondustEffect();
        }
    }, 20000);
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showNotification('🎉 Em đã khám phá được bí mật! Anh yêu em 3000! 💖');
        createCelebration();
        createHeartRain();
        konamiCode = [];
    }
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add parallax effect to floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-elements > *');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Test DOM và gift box functionality
setTimeout(() => {
    const giftBoxTest = document.getElementById('giftBox');
    const giftContentTest = document.getElementById('giftContent');
    
    console.log('DOM Test - Gift box:', giftBoxTest);
    console.log('DOM Test - Gift content:', giftContentTest);
    
    if (giftContentTest) {
        console.log('Gift content current classes:', giftContentTest.classList.toString());
        console.log('Gift content current style:', giftContentTest.style.cssText);
    }
    
    // Test manual opening
    window.testOpenGift = function() {
        if (giftContentTest) {
            giftContentTest.classList.add('show');
            giftContentTest.style.maxHeight = '500px';
            giftContentTest.style.display = 'block';
            console.log('Manual test - Gift opened');
        }
    };
    
    console.log('Type testOpenGift() in console to manually test');
}, 2000);

console.log('🌙 Trang web Trung Thu đã sẵn sàng! Chúc em một mùa Trung Thu thật ngọt ngào! 💕');

/* 
Website Trung Thu hoàn chỉnh với ảnh kỷ niệm! 
Giờ nhấn vào thẻ kỷ niệm chỉ hiện thông báo và hiệu ứng trái tim thôi! �
*/

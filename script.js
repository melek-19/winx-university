// ============================================
// ALFEA AKADEMİSİ - WINX CLUB TEMASINDA WEB SAYFASI
// JAVASCRIPT DOSYASI
// ============================================

console.log('✨ Alfea Akademisi JavaScript Yüklendi! Sihirli Bir Yolculuğa Hoş Geldiniz! ✨');

// ============================================
// ENHANCED SPARKLE TRAIL EFFECT
// ============================================

const sparklesContainer = document.getElementById('sparkles');
const sparkleSymbols = ['✨', '⭐', '💫', '🌟', '💜', '💖', '🎀', '🦋', '🌸'];
const sparkleEmojis = ['✨', '⭐', '💫', '🌟'];

let particleCount = 0;
const maxParticles = 100;

document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.15) {
        createEnhancedSparkle(e.clientX, e.clientY);
    }
});

function createEnhancedSparkle(x, y) {
    if (particleCount > maxParticles) return;
    
    const sparkle = document.createElement('div');
    const symbol = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
    const colors = ['#FFB6C1', '#DDA0DD', '#FFD700', '#FF69B4', '#FFB6E1'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    sparkle.textContent = symbol;
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        font-size: ${1 + Math.random()}rem;
        opacity: 1;
        color: ${randomColor};
        z-index: 1000;
        animation: sparkle-float 1.5s ease-out forwards;
    `;
    
    sparklesContainer.appendChild(sparkle);
    particleCount++;
    
    setTimeout(() => {
        sparkle.remove();
        particleCount--;
    }, 1500);
}

// ============================================
// FLOATING PARTICLES IN BACKGROUND
// ============================================

function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.id = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    document.body.prepend(particlesContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const delay = Math.random() * 5;
        const duration = 5 + Math.random() * 5;
        const size = 2 + Math.random() * 4;
        const emoji = ['✨', '💫', '🌟'][Math.floor(Math.random() * 3)];
        
        particle.textContent = emoji;
        particle.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: -20px;
            font-size: ${size}px;
            opacity: 0.6;
            animation: float-particle ${duration}s ease-in ${delay}s infinite;
            pointer-events: none;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

createFloatingParticles();

// ============================================
// ENHANCED SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
            observer.unobserve(entry.target);
            
            // Add particle burst effect
            createParticleBurst(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, article, .group').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// PARTICLE BURST ON SECTION REVEAL
// ============================================

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        const angle = (i / 8) * Math.PI * 2;
        const velocity = {
            x: Math.cos(angle) * 5,
            y: Math.sin(angle) * 5
        };
        
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            font-size: 1.5rem;
            opacity: 1;
            z-index: 999;
        `;
        particle.textContent = '✨';
        
        document.body.appendChild(particle);
        
        let posX = x;
        let posY = y;
        let life = 1;
        
        const animate = () => {
            life -= 0.02;
            posX += velocity.x;
            posY += velocity.y;
            velocity.y += 0.1;
            
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = life;
            
            if (life > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Create particle effect on navigation
            createParticleBurst(target);
        }
    });
});

// ============================================
// LANGUAGE SWITCHER
// ============================================

const langBtn = document.getElementById('lang-btn');
let currentLang = 'TR';

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'TR' ? 'EN' : 'TR';
    langBtn.innerHTML = `<i class="fas fa-language"></i> ${currentLang}/` + (currentLang === 'TR' ? 'EN' : 'TR');
    langBtn.classList.add('wobble-animation');
    setTimeout(() => langBtn.classList.remove('wobble-animation'), 500);
});

// ============================================
// ENHANCED FORM VALIDATION
// ============================================

const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const age = form.querySelector('input[type="number"]').value;
        const department = form.querySelector('select').value;
        const message = form.querySelector('textarea').value;
        const terms = form.querySelector('input[type="checkbox"]').checked;
        
        if (!name || !email || !age || !department || !message) {
            showNotification('Lütfen tüm alanları doldurunuz!', 'error');
            return;
        }
        
        if (!terms) {
            showNotification('Lütfen şartları kabul ediniz!', 'error');
            return;
        }
        
        // Success with particles
        createParticleBurst(form);
        showNotification(`Hoş geldiniz ${name}! Kaydınız alınmıştır.`, 'success');
        form.reset();
    });
}

// ============================================
// ADVANCED GLOW BUTTON EFFECT
// ============================================

document.querySelectorAll('.glow-button').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.setProperty('--x', x + 'px');
        button.style.setProperty('--y', y + 'px');
        
        // Create hover particles
        if (Math.random() < 0.3) {
            createButtonParticle(e.clientX, e.clientY);
        }
    });
});

function createButtonParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        font-size: 1rem;
        opacity: 1;
        z-index: 999;
    `;
    particle.textContent = Math.random() > 0.5 ? '✨' : '💫';
    
    document.body.appendChild(particle);
    
    let opacity = 1;
    let scale = 1;
    let posY = y;
    
    const animate = () => {
        opacity -= 0.05;
        scale -= 0.05;
        posY -= 2;
        
        particle.style.opacity = opacity;
        particle.style.transform = `scale(${Math.max(0, scale)})`;
        particle.style.top = posY + 'px';
        
        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    animate();
}

// ============================================
// PARALLAX EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(el => {
        const speed = el.getAttribute('data-parallax');
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// ENHANCED HOVER EFFECTS FOR CARDS
// ============================================

document.querySelectorAll('.group').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        card.style.transform = `perspective(1000px) rotateX(${y * 3}deg) rotateY(${x * 3}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
    
    // Add glow effect on hover
    card.addEventListener('mouseenter', () => {
        createParticleBurst(card);
    });
});

// ============================================
// SCROLL PROGRESS BAR
// ============================================

const createProgressBar = () => {
    const progress = document.createElement('div');
    progress.id = 'progress-bar';
    progress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(to right, #FFB6C1, #DDA0DD, #FFB6C1);
        width: 0;
        z-index: 9999;
        box-shadow: 0 0 10px rgba(244, 114, 182, 0.5);
    `;
    document.body.appendChild(progress);
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / totalHeight) * 100;
        progress.style.width = scrolled + '%';
    });
};

createProgressBar();

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const typeColors = {
        'info': '#FFB6C1',
        'success': '#90EE90',
        'warning': '#FFD700',
        'error': '#FF6B6B'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid ${typeColors[type]};
        color: white;
        border-radius: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

window.showNotification = showNotification;

// ============================================
// INITIALIZE ANIMATIONS ON LOAD
// ============================================

window.addEventListener('load', () => {
    console.log('🌟 Alfea Akademisi Yüklendi! Hoş Geldiniz!');
    
    // Animate elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach((el, index) => {
        el.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
        el.style.opacity = '0';
    });
    
    // Create welcome particle burst
    createParticleBurst(document.querySelector('header'));
});

// ============================================
// INTERACTIVE ELEMENT CLICK EFFECTS
// ============================================

document.querySelectorAll('article, .group, .glass-card').forEach(element => {
    element.addEventListener('click', function() {
        createParticleBurst(this);
        this.style.animation = 'pulse-ring 0.6s ease-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 600);
    });
});

// ============================================
// EASTER EGGS
// ============================================

const easterEggKeys = [];
const easterEggCodes = {
    'winx': () => activateWinxMode(),
    'magic': () => activateMagicMode(),
    'bloom': () => activateBloomMode()
};

document.addEventListener('keydown', (e) => {
    easterEggKeys.push(e.key.toLowerCase());
    if (easterEggKeys.length > 10) {
        easterEggKeys.shift();
    }
    
    const keyString = easterEggKeys.join('');
    Object.entries(easterEggCodes).forEach(([code, callback]) => {
        if (keyString.includes(code)) {
            callback();
            easterEggKeys.length = 0;
        }
    });
});

function activateWinxMode() {
    console.log('🌟 WINX MODE ACTIVATED! 🌟');
    document.body.style.filter = 'hue-rotate(45deg) saturate(1.5) brightness(1.1)';
    createParticleBurst(document.body);
    showNotification('✨ WINX MODE ACTIVATED! ✨', 'success');
    
    setTimeout(() => {
        document.body.style.filter = 'none';
    }, 15000);
}

function activateMagicMode() {
    console.log('💜 MAGIC MODE ACTIVATED! 💜');
    document.body.style.filter = 'hue-rotate(280deg) saturate(1.3)';
    showNotification('💜 MAGIC MODE ACTIVATED! 💜', 'info');
    
    setTimeout(() => {
        document.body.style.filter = 'none';
    }, 10000);
}

function activateBloomMode() {
    console.log('🔥 BLOOM MODE ACTIVATED! 🔥');
    document.body.style.filter = 'hue-rotate(0deg) saturate(1.8) brightness(1.2)';
    showNotification('🔥 BLOOM MODE ACTIVATED! 🔥', 'warning');
    
    setTimeout(() => {
        document.body.style.filter = 'none';
    }, 10000);
}

// ============================================
// DARK MODE TOGGLE
// ============================================

const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
};

if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ============================================
// MOUSE TRACKER (Optional)
// ============================================

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function debounce(func, delay) {
    let timeoutId;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(context, args), delay);
    }
}

// ============================================
// LOAD WINX CHARACTERS DATA
// ============================================

async function loadCharactersData() {
    try {
        const response = await fetch('characters.json');
        const data = await response.json();
        console.log('✨ Winx Karakterleri Yüklendi!', data);
        renderAcademicStaff(data.academicStaff);
        return data;
    } catch (error) {
        console.log('characters.json yüklenemedi, fallback verisi kullanılıyor...', error);
        renderAcademicStaff(getFallbackAcademicStaff());
    }
}

// Fallback akademik kadro verisi
function getFallbackAcademicStaff() {
    return [
        {
            "id": 1,
            "name": "Faragonda",
            "role": "Başkan & Kurucusu",
            "specialty": "Genel Büyü Yönetimi",
            "bio": "Alfea Akademisi'nin kurucusu ve başkanı. Binlerce yıllık deneyim ve büyülü bilgiye sahip.",
            "color": "from-purple-600 to-indigo-600",
            "icon": "👑",
            "photo": "faragonda.jpg",
            "courses": [{"name": "Akademik Yönetim ve Liseler", "code": "AD101"}, {"name": "Büyülü Tarih ve Kültür", "code": "AD201"}],
            "achievements": ["Alfea'yı kurdu", "Magix barışçıl", "Trix'e karşı lider"]
        },
        {
            "id": 2,
            "name": "Bloom",
            "role": "Ilk Büyüleri Dekanı",
            "specialty": "Ateş Büyüleri, Dönüşüm Büyüleri",
            "bio": "Genç ama güçlü bir döner. Ateş büyülerinde uzman ve Winx'in lideri.",
            "color": "from-red-500 to-orange-500",
            "icon": "🔥",
            "photo": "bloom.jpg",
            "courses": [{"name": "Ateş Büyülerinin Temelleri", "code": "IB101"}, {"name": "Dönüşüm ve Kanat Geliştirme", "code": "IB201"}, {"name": "İleri Ateş Sihri", "code": "IB301"}],
            "achievements": ["Dönüştürme ustası", "Ateş büyüleri lider", "Kaos ayrıntı"]
        },
        {
            "id": 3,
            "name": "Stella",
            "role": "Kanat Büyüleri Dekanı",
            "specialty": "Işık Büyüleri, Kanat Dönüşümü",
            "bio": "Prensesi ve Solaria'nın sahibi. Işık büyülerinde en iyi öğretmen.",
            "color": "from-yellow-400 to-pink-400",
            "icon": "✨",
            "photo": "stella.jpg",
            "courses": [{"name": "Işık Büyülerinin Temelleri", "code": "KB101"}, {"name": "Kanat Dönüşümü Teknikleri", "code": "KB201"}, {"name": "Güneş Büyüleri", "code": "KB301"}],
            "achievements": ["Işık büyüleri uzmanı", "Kanat dönüşüm eğitmeni", "Prenses"]
        },
        {
            "id": 4,
            "name": "Flora",
            "role": "Doğa Büyüleri Dekanı",
            "specialty": "Bitki Büyüleri, Doğa Kontrol",
            "bio": "Linfiea prensesi. Doğa büyülerine derin bir bağlantısı vardır.",
            "color": "from-green-500 to-teal-500",
            "icon": "🌿",
            "photo": "flora.jpg",
            "courses": [{"name": "Bitki Büyülerinin Temelleri", "code": "DB101"}, {"name": "Doğa Kontrol Teknikleri", "code": "DB201"}, {"name": "Biyomaji ve Çevre", "code": "DB301"}],
            "achievements": ["Bitki manipülasyonu master", "Doğa çiftçi", "Linfiea prensesi"]
        },
        {
            "id": 5,
            "name": "Aisha",
            "role": "Büyü Savunması Dekanı",
            "specialty": "Su Büyüleri, Savunma Tekniği",
            "bio": "Andros'un prensesi. Su büyülerine hakim ve kuvvetli bir savaşçı.",
            "color": "from-blue-500 to-cyan-500",
            "icon": "💧",
            "photo": "aisha.jpg",
            "courses": [{"name": "Su Büyülerinin Temelleri", "code": "BSD101"}, {"name": "Savunma Teknikleri", "code": "BSD201"}, {"name": "Su Dönüşümü ve Kanat", "code": "BSD301"}],
            "achievements": ["Su kontrol ustası", "Savunma taktiği", "Andros prensesi"]
        },
        {
            "id": 6,
            "name": "Tecna",
            "role": "Tekinomans Dekanı",
            "specialty": "Teknomaji, Cihaz Tasarımı",
            "bio": "Zenith'in prensesi. Teknoloji ve büyü kombinasyonunda deha.",
            "color": "from-cyan-600 to-blue-600",
            "icon": "⚡",
            "photo": "tecna.jpg",
            "courses": [{"name": "Teknomaji Temelleri", "code": "TM101"}, {"name": "Cihaz Tasarımı ve İnşası", "code": "TM201"}, {"name": "Dijital Büyü ve Program Yazılımı", "code": "TM301"}],
            "achievements": ["Teknomaji uzmanı", "Cihaz tasarımcısı", "Zenith prensesi"]
        },
        {
            "id": 7,
            "name": "Musa",
            "role": "Telepath Büyüleri Dekanı",
            "specialty": "Ses Büyüleri, Telepatik İletişim",
            "bio": "Melodia'nın prensesi. Müzik ve ses büyülerine sahip, duygusal bağlantı uzmanı.",
            "color": "from-purple-500 to-pink-500",
            "icon": "🎵",
            "photo": "musa.jpg",
            "courses": [{"name": "Ses Büyülerinin Temelleri", "code": "TB101"}, {"name": "Telepatik İletişim", "code": "TB201"}, {"name": "Müzikal Sihir ve Harmonya", "code": "TB301"}],
            "achievements": ["Ses büyüleri lider", "Telepatik iletişim", "Melodia prensesi"]
        },
        {
            "id": 8,
            "name": "Griselda",
            "role": "Fiziksel Eğitim & Savunma Öğretmeni",
            "specialty": "Dövüş Sanatları, Fiziksel Antrenman",
            "bio": "Sert ama adil bir eğitmen. Tüm öğrencilerin fiziksel güçlerini geliştirmelerine yardımcı olur.",
            "color": "from-slate-600 to-gray-600",
            "icon": "💪",
            "photo": "griselda.jpg",
            "courses": [{"name": "Fiziksel Eğitim ve Antrenman", "code": "EG101"}, {"name": "Dövüş Sanatları Temelleri", "code": "EG201"}],
            "achievements": ["Dövüş eğitmeni", "Fiziksel kondisyon uzmanı", "Disiplin lider"]
        },
        {
            "id": 9,
            "name": "Sky",
            "role": "Askeri Eğitim & Taktik Öğretmeni",
            "specialty": "Strateji, Askeri Taktik, Liderlik",
            "bio": "Evryon prinsesi. Askeri eğitim ve strateji konusunda uzman pilot.",
            "color": "from-blue-700 to-indigo-700",
            "icon": "🛡️",
            "photo": "sky.jpg",
            "courses": [{"name": "Askeri Strateji ve Taktik", "code": "AT101"}, {"name": "Liderlik ve Komuta", "code": "AT201"}],
            "achievements": ["Askeri stratejist", "Uçak pilotu", "Liderlik eğitmeni"]
        },
        {
            "id": 10,
            "name": "Brandon",
            "role": "Kanat Uçuş & Hava Taktiği Öğretmeni",
            "specialty": "Kanat Kontrolü, Hava Manevrası",
            "bio": "Evryon'un başkomutanı. Kanat uçuşu ve hava taktiğinde en deneyimli.",
            "color": "from-amber-600 to-orange-600",
            "icon": "🦅",
            "photo": "brandon.jpg",
            "courses": [{"name": "Kanat Uçuş Teknikleri", "code": "KT101"}, {"name": "Hava Manevrası ve Uçak Pilotajı", "code": "KT201"}],
            "achievements": ["Kanat uçuş ustası", "Hava taktiği", "Paladin"]
        }
    ];
}

// ============================================
// RENDER ACADEMIC STAFF CARDS
// ============================================

function renderAcademicStaff(staff) {
    const grid = document.getElementById('academic-staff-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    staff.forEach((person, index) => {
        const cardHTML = createStaffCard(person, index);
        grid.innerHTML += cardHTML;
    });
    
    // Add click handlers for courses
    document.querySelectorAll('.toggle-courses-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const coursesList = this.nextElementSibling;
            coursesList.style.display = coursesList.style.display === 'none' ? 'block' : 'none';
            this.textContent = coursesList.style.display === 'none' ? '👇 Dersler' : '👆 Dersler';
        });
    });
}

function createStaffCard(person, index) {
    const hasPhoto = person.photo && person.photo.trim().length > 0;
    const hasCourses = person.courses && person.courses.length > 0;
    
    let coursesHTML = '';
    if (hasCourses) {
        coursesHTML = `
            <button class="toggle-courses-btn text-xs px-3 py-1 bg-pink-400/30 hover:bg-pink-400/50 rounded-full transition-colors duration-300 text-pink-200 mb-2 w-full">
                👇 Dersler
            </button>
            <div class="courses-list hidden bg-black/20 rounded-lg p-3 text-xs space-y-1">
                ${person.courses.map(course => `
                    <div class="flex justify-between items-center">
                        <span class="text-white/70">${course.name}</span>
                        <span class="text-pink-300 font-semibold">${course.code}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    const colorClass = person.color || 'from-pink-600 to-purple-600';
    const animationDelay = index * 0.1;
    const borderColor = person.icon === '👑' ? 'border-purple-400/30' : 
                        person.icon === '🔥' ? 'border-red-400/30' :
                        person.icon === '✨' ? 'border-yellow-400/30' :
                        person.icon === '🌿' ? 'border-green-400/30' :
                        person.icon === '💧' ? 'border-blue-400/30' :
                        person.icon === '⚡' ? 'border-cyan-400/30' :
                        person.icon === '🎵' ? 'border-purple-400/30' :
                        person.icon === '💪' ? 'border-slate-400/30' :
                        person.icon === '🛡️' ? 'border-blue-400/30' :
                        person.icon === '🦅' ? 'border-amber-400/30' : 'border-pink-400/30';
    
    return `
        <div class="group relative rounded-3xl overflow-hidden bg-gradient-to-br ${colorClass}/50 ${borderColor} border hover:border-opacity-100 transition-all duration-500 hover:shadow-2xl transform hover:scale-105 backdrop-blur-md" style="animation: fadeInUp 0.8s ease-out ${animationDelay}s both;">
            <div class="absolute inset-0 bg-gradient-to-br ${colorClass}/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="p-6 relative z-10">
                ${hasPhoto ? `<div class="staff-photo mb-4 rounded-2xl overflow-hidden h-32 w-full"><img src="${person.photo}" alt="${person.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" loading="lazy"><div class="photo-fallback hidden">${person.icon}</div></div>` : `<div class="text-6xl mb-3 text-center animate-bounce" style="animation-delay: ${animationDelay}s">${person.icon}</div>`}
                <h3 class="text-2xl font-bold text-center mb-1 magic-text" style="font-family: 'Playfair Display';">${person.name}</h3>
                <p class="text-pink-300 text-center font-semibold mb-3 text-sm gradient-magic-text">${person.role}</p>
                
                <div class="space-y-2 text-white/70 text-xs">
                    <p><span class="text-pink-300 font-semibold">Uzmanlık:</span> ${person.specialty}</p>
                    <p class="leading-relaxed">${person.bio}</p>
                    
                    ${coursesHTML}
                    
                    ${person.achievements && person.achievements.length > 0 ? `
                        <div class="flex flex-wrap gap-2 pt-2">
                            ${person.achievements.map(achievement => `
                                <span class="px-2 py-1 bg-pink-500/30 rounded-full text-xs text-pink-200">${achievement}</span>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

loadCharactersData();

// ============================================
// ADAPTIVE BACKGROUND
// ============================================

function createAdaptiveBackground() {
    // Bu fonksiyon dinamik arka plan efektleri ekleyebilir
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.body.style.setProperty('--scroll-percent', scrollPercent + '%');
}

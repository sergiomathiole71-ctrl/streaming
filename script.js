// Configurações e variáveis globais
const CONFIG = {
    animationDuration: 1000,
    scrollThreshold: 100,
    particleCount: 50,
    mouseTrail: true,
    parallaxIntensity: 0.5
};

// Inicialização do site
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    initializeScrollEffects();
    initializeInteractiveElements();
    initializeParticleSystem();
    initializeMouseTrail();
    initializeCounterAnimations();
    initializeFormHandling();
    initializeNavigation();
});

// Animações de entrada
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                animateElement(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.plan-card, .service-card, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Animação de elementos individuais
function animateElement(element) {
    const animations = ['fadeInUp', 'fadeInLeft', 'fadeInRight', 'zoomIn'];
    const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
    
    element.style.animation = `${randomAnimation} 0.6s ease-out forwards`;
}

// Efeitos de scroll
function initializeScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.bg-animation');
        
        parallaxElements.forEach(element => {
            const speed = CONFIG.parallaxIntensity;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Navbar effect
        const navbar = document.querySelector('.navbar');
        if (scrolled > CONFIG.scrollThreshold) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });
}

// Elementos interativos
function initializeInteractiveElements() {
    // Cards hover effects
    document.querySelectorAll('.plan-card, .service-card').forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            createGlowEffect(e.target);
        });
        
        card.addEventListener('mouseleave', (e) => {
            removeGlowEffect(e.target);
        });
    });
    
    // Button hover effects
    document.querySelectorAll('.cta-button, .plan-button, .submit-button').forEach(button => {
        button.addEventListener('mouseenter', (e) => {
            createRippleEffect(e.target);
        });
    });
}

// Sistema de partículas
function initializeParticleSystem() {
    const particleContainer = document.querySelector('.particle-field');
    if (!particleContainer) return;
    
    for (let i = 0; i < CONFIG.particleCount; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: var(--primary-color);
        border-radius: 50%;
        opacity: 0.7;
        animation: float-particle ${3 + Math.random() * 4}s linear infinite;
    `;
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(particle);
}

// Efeito de rastro do mouse
function initializeMouseTrail() {
    if (!CONFIG.mouseTrail) return;
    
    const trailContainer = document.createElement('div');
    trailContainer.className = 'mouse-trail-container';
    trailContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    
    document.body.appendChild(trailContainer);
    
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        createTrailDot(trailX, trailY);
        
        requestAnimationFrame(updateTrail);
    }
    
    updateTrail();
}

function createTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        opacity: 0.8;
        transition: opacity 0.5s;
    `;
    
    document.querySelector('.mouse-trail-container').appendChild(dot);
    
    setTimeout(() => {
        dot.style.opacity = '0';
        setTimeout(() => dot.remove(), 500);
    }, 100);
}

// Animação de contadores
function initializeCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (target >= 1000) {
            element.textContent = (current / 1000).toFixed(1) + 'K';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Manipulação de formulários
function initializeFormHandling() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Simulação de envio
        const submitButton = e.target.querySelector('.submit-button');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            submitButton.innerHTML = '<i class="fas fa-check"></i> Enviado!';
            submitButton.style.background = 'var(--gradient-secondary)';
            
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                submitButton.style.background = 'var(--gradient-primary)';
                e.target.reset();
            }, 2000);
        }, 1500);
    });
}

// Navegação suave
function initializeNavigation() {
    // Smooth scroll para links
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
    
    // Menu mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Funções auxiliares
function createGlowEffect(element) {
    const glow = document.createElement('div');
    glow.className = 'glow-effect';
    glow.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--gradient-primary);
        opacity: 0.1;
        border-radius: inherit;
        z-index: -1;
        transition: opacity 0.3s;
    `;
    
    element.style.position = 'relative';
    element.appendChild(glow);
    
    setTimeout(() => {
        glow.style.opacity = '0.2';
    }, 10);
}

function removeGlowEffect(element) {
    const glow = element.querySelector('.glow-effect');
    if (glow) {
        glow.remove();
    }
}

function createRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    `;
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Utilitários
function scrollToPlans() {
    document.getElementById('plans').scrollIntoView({
        behavior: 'smooth'
    });
}

// Performance optimization
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate positions and effects
        initializeAnimations();
    }, 250);
});

// Lazy loading para imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// CSS para animações adicionais
const additionalStyles = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes zoomIn {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes float-particle {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.7;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;

// Adicionar estilos adicionais
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Console Easter Egg
console.log(`
    %c🚀 StreamTech - Portal de Streaming Premium
    %cDesenvolvido com tecnologia de ponta e design futurista
    %cVisite: streamtech.com
`, 
    'color: #00f5ff; font-size: 20px; font-weight: bold;',
    'color: #ff0080; font-size: 14px;',
    'color: #7b68ee; font-size: 12px;'
);

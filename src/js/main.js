document.addEventListener('DOMContentLoaded', function() {
    // Matrix Rain Effect
    createMatrixRain();
    
    // Typewriter effects
    initTypewriterEffects();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Add glitch effects
    initGlitchEffects();
    
    // Initialize particle system
    initParticleSystem();
});

// Matrix Rain Background Effect
function createMatrixRain() {
    const matrixBg = document.querySelector('.matrix-bg');
    const chars = '01';
    const fontSize = 14;
    const columns = Math.floor(window.innerWidth / fontSize);
    
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '-2';
    canvas.style.opacity = '0.1';
    
    const ctx = canvas.getContext('2d');
    ctx.font = fontSize + 'px Fira Code';
    ctx.fillStyle = '#00FF41';
    
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00FF41';
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    matrixBg.appendChild(canvas);
    setInterval(drawMatrix, 100);
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Typewriter Effect for Commands
function initTypewriterEffects() {
    const typewriterElements = document.querySelectorAll('.typing-animation');
    
    typewriterElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.width = '0';
        
        setTimeout(() => {
            let i = 0;
            const timer = setInterval(() => {
                element.textContent = text.slice(0, i);
                element.style.width = ((i / text.length) * 100) + '%';
                i++;
                
                if (i > text.length) {
                    clearInterval(timer);
                    element.style.borderRight = 'none';
                }
            }, 100);
        }, 1000);
    });
}

// Scroll Animations with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInFromLeft 0.8s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Animate sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateX(-50px)';
        observer.observe(section);
    });
    
    // Add slide animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInFromLeft {
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Glitch Effects
function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.ascii-art pre');
    
    glitchElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.classList.add('glitch');
            element.setAttribute('data-text', element.textContent);
            
            setTimeout(() => {
                element.classList.remove('glitch');
            }, 500);
        });
    });
    
    // Random glitch on terminal title
    const terminalTitle = document.querySelector('.terminal-title');
    if (terminalTitle) {
        setInterval(() => {
            if (Math.random() > 0.95) {
                terminalTitle.style.textShadow = '2px 0 #ff0080, -2px 0 #00bfff';
                setTimeout(() => {
                    terminalTitle.style.textShadow = 'none';
                }, 100);
            }
        }, 1000);
    }
}

// Particle System for Background
function initParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '-1';
    document.body.appendChild(particleContainer);
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.backgroundColor = '#00FF41';
        particle.style.boxShadow = '0 0 10px #00FF41';
        particle.style.borderRadius = '50%';
        particle.style.opacity = Math.random();
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        particleContainer.appendChild(particle);
        
        const duration = 3000 + Math.random() * 2000;
        const endX = startX + (Math.random() - 0.5) * 200;
        const endY = startY + (Math.random() - 0.5) * 200;
        
        particle.animate([
            { 
                left: startX + 'px', 
                top: startY + 'px',
                opacity: particle.style.opacity
            },
            { 
                left: endX + 'px', 
                top: endY + 'px',
                opacity: 0
            }
        ], {
            duration: duration,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
    
    // Create particles periodically
    setInterval(createParticle, 500);
}

// Enhanced Skill Progress Animation
function animateSkillProgress() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = document.createElement('div');
                progressBar.style.height = '2px';
                progressBar.style.background = 'linear-gradient(90deg, #00FF41, #0DFF0D)';
                progressBar.style.marginTop = '5px';
                progressBar.style.width = '0%';
                progressBar.style.transition = 'width 2s ease-out';
                progressBar.style.boxShadow = '0 0 10px #00FF41';
                
                const sizeText = entry.target.querySelector('.size').textContent;
                const percentage = parseInt(sizeText);
                
                entry.target.appendChild(progressBar);
                
                setTimeout(() => {
                    progressBar.style.width = percentage + '%';
                }, 100);
                
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillItems.forEach(item => progressObserver.observe(item));
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', animateSkillProgress);

// Terminal Boot Sequence
function initBootSequence() {
    const bootLines = document.querySelectorAll('.boot-sequence .line');
    const bootSound = () => {
        // Simulate terminal boot sounds with Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    };
    
    bootLines.forEach((line, index) => {
        setTimeout(() => {
            bootSound();
        }, (index + 1) * 500);
    });
}

// Cursor Blink Effect
function initCursorBlink() {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        setInterval(() => {
            cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
        }, 500);
    }
}

// Enhanced Project Card Hover Effects
function initProjectCardEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add scan line effect
            const scanLine = document.createElement('div');
            scanLine.style.position = 'absolute';
            scanLine.style.top = '0';
            scanLine.style.left = '0';
            scanLine.style.width = '100%';
            scanLine.style.height = '2px';
            scanLine.style.background = 'linear-gradient(90deg, transparent, #00FF41, transparent)';
            scanLine.style.animation = 'scan 1s ease-in-out';
            card.appendChild(scanLine);
            
            setTimeout(() => scanLine.remove(), 1000);
        });
    });
    
    // Add scan animation
    const scanStyle = document.createElement('style');
    scanStyle.textContent = `
        @keyframes scan {
            0% { top: 0; opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
    `;
    document.head.appendChild(scanStyle);
}

// Initialize all enhanced effects
document.addEventListener('DOMContentLoaded', () => {
    initBootSequence();
    initCursorBlink();
    initProjectCardEffects();
});

// Command Line Interaction
function initCommandLine() {
    const commandLine = document.querySelector('.command-line .prompt');
    if (commandLine) {
        const commands = [
            'ls -la',
            'cat skills.txt',
            'pwd',
            './contact.sh',
            'git status',
            'npm run dev'
        ];
        
        let currentCommand = 0;
        
        setInterval(() => {
            const commandSpan = commandLine.querySelector('.command') || document.createElement('span');
            commandSpan.className = 'command';
            commandSpan.textContent = commands[currentCommand];
            
            if (!commandLine.querySelector('.command')) {
                commandLine.appendChild(commandSpan);
            }
            
            currentCommand = (currentCommand + 1) % commands.length;
        }, 5000);
    }
}
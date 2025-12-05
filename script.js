/**
 * Presentación Profesional n8n
 * Sistema de navegación y efectos interactivos
 */

class Presentation {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.isAnimating = false;
        this.init();
    }

    init() {
        this.createProgressDots();
        this.updateUI();
        this.bindEvents();
        this.initCursor();
        this.animateCurrentSlide();
        console.log(`✨ Presentación n8n cargada: ${this.totalSlides} diapositivas`);
    }

    // Crear puntos de progreso lateral
    createProgressDots() {
        const container = document.getElementById('progressDots');
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = `progress-dot ${i === 0 ? 'active' : ''}`;
            dot.dataset.slide = i;
            dot.addEventListener('click', () => this.goToSlide(i));
            container.appendChild(dot);
        }
    }

    // Vincular eventos
    bindEvents() {
        // Teclado
        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        // Botones de navegación
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());
        document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());

        // Toggle del menú
        document.getElementById('navToggle').addEventListener('click', () => this.toggleNav());

        // Lista de navegación
        document.querySelectorAll('.nav-list li').forEach(item => {
            item.addEventListener('click', () => {
                this.goToSlide(parseInt(item.dataset.slide));
                this.toggleNav();
            });
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            const nav = document.getElementById('sideNav');
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !e.target.closest('#navToggle')) {
                this.toggleNav();
            }
        });

        // Scroll con rueda del mouse
        let scrollTimeout;
        document.addEventListener('wheel', (e) => {
            if (scrollTimeout) return;
            scrollTimeout = setTimeout(() => {
                scrollTimeout = null;
            }, 800);
            
            if (e.deltaY > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }, { passive: true });

        // Touch events
        let touchStartY = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const touchEndY = e.changedTouches[0].clientY;
            const diff = touchStartY - touchEndY;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        }, { passive: true });

        // Redimensionar ventana
        window.addEventListener('resize', () => this.handleResize());
    }

    // Manejar teclas
    handleKeydown(e) {
        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case 'PageDown':
            case ' ':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                this.prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
                break;
            case 'f':
            case 'F':
                this.toggleFullscreen();
                break;
            case 'm':
            case 'M':
                this.toggleNav();
                break;
            case 'Escape':
                const nav = document.getElementById('sideNav');
                if (nav.classList.contains('active')) {
                    this.toggleNav();
                }
                break;
        }
    }

    // Navegación
    nextSlide() {
        if (this.isAnimating || this.currentSlide >= this.totalSlides - 1) return;
        this.goToSlide(this.currentSlide + 1);
    }

    prevSlide() {
        if (this.isAnimating || this.currentSlide <= 0) return;
        this.goToSlide(this.currentSlide - 1);
    }

    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides || index === this.currentSlide) return;
        
        this.isAnimating = true;
        
        // Ocultar slide actual
        this.slides[this.currentSlide].classList.remove('active');
        
        // Actualizar índice
        this.currentSlide = index;
        
        // Mostrar nueva slide
        this.slides[this.currentSlide].classList.add('active');
        
        // Actualizar UI
        this.updateUI();
        
        // Animar elementos de la slide
        this.animateCurrentSlide();
        
        // Desbloquear después de la animación
        setTimeout(() => {
            this.isAnimating = false;
        }, 600);
    }

    // Actualizar interfaz
    updateUI() {
        // Contador
        const current = String(this.currentSlide + 1).padStart(2, '0');
        const total = String(this.totalSlides).padStart(2, '0');
        document.getElementById('currentSlide').textContent = current;
        document.getElementById('totalSlides').textContent = total;

        // Barra de progreso
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;

        // Puntos de progreso
        document.querySelectorAll('.progress-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === this.currentSlide);
        });

        // Botones
        document.getElementById('prevBtn').disabled = this.currentSlide === 0;
        document.getElementById('nextBtn').disabled = this.currentSlide === this.totalSlides - 1;

        // Lista de navegación
        document.querySelectorAll('.nav-list li').forEach((item, i) => {
            item.classList.toggle('active', i === this.currentSlide);
        });
    }

    // Animar elementos de la slide actual
    animateCurrentSlide() {
        const slide = this.slides[this.currentSlide];
        const elements = slide.querySelectorAll('.glass-card, .stat-item, .concept-card, .use-case-card, .demo-node, .step-item, .conclusion-card');
        
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100 + (index * 80));
        });
    }

    // Toggle navegación
    toggleNav() {
        document.getElementById('sideNav').classList.toggle('active');
    }

    // Pantalla completa
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error pantalla completa:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    // Cursor personalizado
    initCursor() {
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        
        if (!cursor || !follower) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            // Cursor principal
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;

            // Seguidor
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;

            requestAnimationFrame(animate);
        };
        animate();

        // Efecto hover en elementos interactivos
        const interactiveElements = document.querySelectorAll('button, a, .nav-list li, .concept-card, .use-case-card, .demo-node, .progress-dot');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                follower.style.borderColor = 'var(--accent)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.borderColor = 'var(--primary)';
            });
        });
    }

    // Manejar redimensionamiento
    handleResize() {
        // Recalcular si es necesario
    }
}

// Efectos adicionales para demo
class DemoEffects {
    constructor() {
        this.initWorkflowAnimation();
        this.initCounterAnimation();
    }

    initWorkflowAnimation() {
        // Animación de conectores en demo
        const connectors = document.querySelectorAll('.demo-connector');
        let activeIndex = 0;

        setInterval(() => {
            connectors.forEach((c, i) => {
                c.classList.toggle('active', i === activeIndex);
            });
            activeIndex = (activeIndex + 1) % connectors.length;
        }, 1500);
    }

    initCounterAnimation() {
        // Observer para animar números cuando son visibles
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stat-value').forEach(el => observer.observe(el));
    }

    animateCounter(element) {
        const text = element.textContent;
        const match = text.match(/(\d+)/);
        if (!match) return;

        const target = parseInt(match[1]);
        const suffix = text.replace(/\d+/, '');
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.innerHTML = Math.floor(current) + suffix;
        }, 16);
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    new Presentation();
    new DemoEffects();
});

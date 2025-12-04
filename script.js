// ========================================
// PRESENTACIÓN INTERACTIVA - n8n
// ========================================

class Presentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 9;
        this.slides = document.querySelectorAll('.slide');
        this.isAnimating = false;
        
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.setupKeyboard();
        this.setupSidebar();
        this.setupDemo();
        this.setupTouchNavigation();
        this.updateUI();
        
        // Actualizar total de slides
        document.getElementById('totalSlides').textContent = this.totalSlides;
    }
    
    // ========================================
    // NAVEGACIÓN
    // ========================================
    
    setupNavigation() {
        // Botones de navegación
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());
        document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());
        
        // Click en slide para avanzar
        document.querySelectorAll('.slide').forEach(slide => {
            slide.addEventListener('click', (e) => {
                // No avanzar si se hace click en elementos interactivos
                if (e.target.closest('button, a, .use-case-card, .node, .workflow-node')) return;
                this.nextSlide();
            });
        });
    }
    
    setupKeyboard() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                case 'Enter':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.prevSlide();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
                case 'f':
                case 'F':
                    this.toggleFullscreen();
                    break;
                case 'm':
                case 'M':
                    this.toggleSidebar();
                    break;
                case 'Escape':
                    this.closeSidebar();
                    break;
            }
            
            // Números 1-9 para ir a slides
            if (e.key >= '1' && e.key <= '9') {
                const slideIndex = parseInt(e.key) - 1;
                if (slideIndex < this.totalSlides) {
                    this.goToSlide(slideIndex);
                }
            }
        });
    }
    
    setupTouchNavigation() {
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
        
        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        };
        
        this.handleSwipe = handleSwipe;
    }
    
    nextSlide() {
        if (this.isAnimating) return;
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }
    
    prevSlide() {
        if (this.isAnimating) return;
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }
    
    goToSlide(index) {
        if (this.isAnimating || index === this.currentSlide) return;
        if (index < 0 || index >= this.totalSlides) return;
        
        this.isAnimating = true;
        
        // Remover clases actuales
        this.slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i < index) {
                slide.classList.add('prev');
            }
        });
        
        // Activar nuevo slide
        this.slides[index].classList.add('active');
        this.currentSlide = index;
        
        // Reiniciar animaciones del slide actual
        this.restartAnimations(this.slides[index]);
        
        // Actualizar UI
        this.updateUI();
        
        // Cerrar sidebar si está abierto
        this.closeSidebar();
        
        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }
    
    restartAnimations(slide) {
        // Reiniciar animaciones de elementos
        const animatedElements = slide.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // Trigger reflow
            el.style.animation = null;
        });
    }
    
    updateUI() {
        // Actualizar contador
        document.getElementById('currentSlide').textContent = this.currentSlide + 1;
        
        // Actualizar barra de progreso
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        document.getElementById('progress').style.width = `${progress}%`;
        
        // Actualizar sidebar
        document.querySelectorAll('.slide-list li').forEach((item, i) => {
            item.classList.toggle('active', i === this.currentSlide);
        });
        
        // Habilitar/deshabilitar botones
        document.getElementById('prevBtn').disabled = this.currentSlide === 0;
        document.getElementById('nextBtn').disabled = this.currentSlide === this.totalSlides - 1;
    }
    
    // ========================================
    // SIDEBAR
    // ========================================
    
    setupSidebar() {
        const sidebar = document.getElementById('sidebar');
        const toggle = document.getElementById('sidebarToggle');
        
        toggle.addEventListener('click', () => this.toggleSidebar());
        
        // Click en items del menú
        document.querySelectorAll('.slide-list li').forEach(item => {
            item.addEventListener('click', () => {
                const slideIndex = parseInt(item.dataset.slide);
                this.goToSlide(slideIndex);
            });
        });
        
        // Cerrar al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
                this.closeSidebar();
            }
        });
    }
    
    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('active');
    }
    
    closeSidebar() {
        document.getElementById('sidebar').classList.remove('active');
    }
    
    // ========================================
    // PANTALLA COMPLETA
    // ========================================
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error al entrar en pantalla completa:', err);
            });
        } else {
            document.exitFullscreen();
        }
        
        // Actualizar icono
        const btn = document.getElementById('fullscreenBtn');
        const icon = btn.querySelector('i');
        
        setTimeout(() => {
            if (document.fullscreenElement) {
                icon.classList.remove('fa-expand');
                icon.classList.add('fa-compress');
            } else {
                icon.classList.remove('fa-compress');
                icon.classList.add('fa-expand');
            }
        }, 100);
    }
    
    // ========================================
    // DEMO INTERACTIVA
    // ========================================
    
    setupDemo() {
        const runDemoBtn = document.getElementById('runDemo');
        if (runDemoBtn) {
            runDemoBtn.addEventListener('click', () => this.runWorkflowDemo());
        }
    }
    
    async runWorkflowDemo() {
        const nodes = document.querySelectorAll('.workflow-node');
        const btn = document.getElementById('runDemo');
        
        // Deshabilitar botón
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ejecutando...';
        
        // Resetear nodos
        nodes.forEach(node => node.classList.remove('active'));
        
        // Animar cada nodo secuencialmente
        for (let i = 0; i < nodes.length; i++) {
            await this.delay(600);
            nodes[i].classList.add('active');
            
            // Efecto de sonido visual
            this.pulseNode(nodes[i]);
        }
        
        await this.delay(500);
        
        // Mostrar éxito
        btn.innerHTML = '<i class="fas fa-check"></i> ¡Completado!';
        btn.style.background = 'linear-gradient(135deg, #4ecdc4, #44a08d)';
        
        await this.delay(2000);
        
        // Resetear
        nodes.forEach(node => node.classList.remove('active'));
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-play"></i> Simular Ejecución';
        btn.style.background = '';
    }
    
    pulseNode(node) {
        const content = node.querySelector('.node-content');
        content.style.transform = 'scale(1.2)';
        content.style.boxShadow = '0 0 30px rgba(255, 109, 90, 0.6)';
        
        setTimeout(() => {
            content.style.transform = '';
            content.style.boxShadow = '';
        }, 300);
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ========================================
// FUNCIONES GLOBALES
// ========================================

function showUseCase(card) {
    // Agregar efecto de selección
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = '';
    }, 150);
    
    // Mostrar tooltip o modal (opcional)
    const title = card.querySelector('h4').textContent;
    console.log(`Caso seleccionado: ${title}`);
}

// ========================================
// EFECTOS ADICIONALES
// ========================================

// Partículas de fondo (opcional)
function createParticles() {
    const container = document.querySelector('.intro-slide');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 109, 90, ${Math.random() * 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
        `;
        container.appendChild(particle);
    }
}

// ========================================
// INICIALIZACIÓN
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Iniciar presentación
    const presentation = new Presentation();
    
    // Crear partículas
    createParticles();
    
    // Prevenir zoom en móviles con doble tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Log de inicio
    console.log('🚀 Presentación n8n cargada');
    console.log('Controles: ← → para navegar, F para pantalla completa, M para menú');
});

// Agregar estilos para partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
    
    .particle {
        pointer-events: none;
        z-index: 0;
    }
`;
document.head.appendChild(style);

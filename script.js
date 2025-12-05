// Presentación n8n - Script de navegación

class Presentation {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.init();
    }

    init() {
        this.updateUI();
        this.bindEvents();
        console.log(`Presentación cargada: ${this.totalSlides} diapositivas`);
    }

    bindEvents() {
        // Navegación con teclado
        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        // Botones de navegación
        document.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());
        document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());

        // Sidebar toggle
        document.getElementById('sidebarToggle').addEventListener('click', () => this.toggleSidebar());

        // Lista de slides en sidebar
        document.querySelectorAll('.slide-list li').forEach((item) => {
            item.addEventListener('click', () => {
                const slideIndex = parseInt(item.dataset.slide);
                this.goToSlide(slideIndex);
                this.toggleSidebar();
            });
        });

        // Cerrar sidebar al hacer clic fuera
        document.addEventListener('click', (e) => {
            const sidebar = document.getElementById('sidebar');
            if (sidebar.classList.contains('active') && 
                !sidebar.contains(e.target) && 
                !e.target.closest('#sidebarToggle')) {
                this.toggleSidebar();
            }
        });

        // Touch events para swipe
        let touchStartX = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        }, { passive: true });
    }

    handleKeydown(e) {
        switch(e.key) {
            case 'ArrowRight':
            case 'PageDown':
            case ' ':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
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
                this.toggleSidebar();
                break;
            case 'Escape':
                const sidebar = document.getElementById('sidebar');
                if (sidebar.classList.contains('active')) {
                    this.toggleSidebar();
                }
                break;
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    prevSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides) return;
        
        // Remover clase active de slide actual
        this.slides[this.currentSlide].classList.remove('active');
        
        // Actualizar índice
        this.currentSlide = index;
        
        // Añadir clase active a nueva slide
        this.slides[this.currentSlide].classList.add('active');
        
        // Actualizar UI
        this.updateUI();
    }

    updateUI() {
        // Actualizar contador
        document.getElementById('currentSlide').textContent = this.currentSlide + 1;
        document.getElementById('totalSlides').textContent = this.totalSlides;

        // Actualizar barra de progreso
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;

        // Actualizar botones
        document.getElementById('prevBtn').disabled = this.currentSlide === 0;
        document.getElementById('nextBtn').disabled = this.currentSlide === this.totalSlides - 1;

        // Actualizar sidebar
        document.querySelectorAll('.slide-list li').forEach((item, i) => {
            item.classList.toggle('active', i === this.currentSlide);
        });
    }

    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('active');
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error al entrar en pantalla completa:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Presentation();
});

/**
 * Presentación Interactiva n8n
 * Sistema de navegación y funcionalidades interactivas
 */

class Presentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 0;
        this.slides = [];
        this.isAnimating = false;
        this.timer = { running: false, seconds: 0, interval: null };
        this.touchStart = { x: 0, y: 0 };
        this.presenterConfig = {
            1: [0, 1, 2, 3, 4],  // Diapositivas del Expositor 1
            2: [5, 6, 7, 8]      // Diapositivas del Expositor 2
        };
        
        this.init();
    }

    init() {
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        
        this.hideLoading();
        this.updateSlide();
        this.bindEvents();
        this.initInteractiveElements();
        
        console.log(`Presentación iniciada: ${this.totalSlides} diapositivas`);
    }

    hideLoading() {
        const loading = document.querySelector('.loading');
        if (loading) {
            setTimeout(() => loading.classList.add('hidden'), 500);
        }
    }

    bindEvents() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Navigation buttons
        document.getElementById('prevBtn')?.addEventListener('click', () => this.prevSlide());
        document.getElementById('nextBtn')?.addEventListener('click', () => this.nextSlide());
        document.getElementById('fullscreenBtn')?.addEventListener('click', () => this.toggleFullscreen());
        
        // Timer controls
        document.getElementById('timerToggle')?.addEventListener('click', () => this.toggleTimer());
        document.getElementById('timerReset')?.addEventListener('click', () => this.resetTimer());
        
        // Sidebar
        document.querySelector('.sidebar-toggle')?.addEventListener('click', () => this.toggleSidebar());
        
        // Slide list clicks
        document.querySelectorAll('.slide-list li').forEach((item, index) => {
            item.addEventListener('click', () => {
                this.goToSlide(index);
                this.toggleSidebar();
            });
        });
        
        // Touch events
        document.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        document.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });
        
        // Click outside sidebar
        document.addEventListener('click', (e) => {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar.classList.contains('active') && 
                !sidebar.contains(e.target) && 
                !e.target.closest('.sidebar-toggle')) {
                this.toggleSidebar();
            }
        });
    }

    handleKeydown(e) {
        switch (e.key) {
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
            case 't':
            case 'T':
                this.toggleTimer();
                break;
            case 'm':
            case 'M':
                this.toggleSidebar();
                break;
            case 'Escape':
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                }
                const sidebar = document.querySelector('.sidebar');
                if (sidebar?.classList.contains('active')) {
                    this.toggleSidebar();
                }
                break;
        }
        
        // Number keys for quick navigation
        if (e.key >= '1' && e.key <= '9') {
            const slideNum = parseInt(e.key) - 1;
            if (slideNum < this.totalSlides) {
                this.goToSlide(slideNum);
            }
        }
    }

    handleTouchStart(e) {
        this.touchStart.x = e.changedTouches[0].screenX;
        this.touchStart.y = e.changedTouches[0].screenY;
    }

    handleTouchEnd(e) {
        const touchEnd = {
            x: e.changedTouches[0].screenX,
            y: e.changedTouches[0].screenY
        };
        
        const diffX = this.touchStart.x - touchEnd.x;
        const diffY = this.touchStart.y - touchEnd.y;
        
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    }

    nextSlide() {
        if (this.isAnimating || this.currentSlide >= this.totalSlides - 1) return;
        this.goToSlide(this.currentSlide + 1);
    }

    prevSlide() {
        if (this.isAnimating || this.currentSlide <= 0) return;
        this.goToSlide(this.currentSlide - 1);
    }

    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides || this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Update slide classes
        this.slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i < index) {
                slide.classList.add('prev');
            } else if (i === index) {
                slide.classList.add('active');
            }
        });
        
        // Update slide list
        document.querySelectorAll('.slide-list li').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        
        this.currentSlide = index;
        this.updateSlide();
        
        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }

    updateSlide() {
        // Update counter
        const currentEl = document.getElementById('currentSlide');
        const totalEl = document.getElementById('totalSlides');
        if (currentEl) currentEl.textContent = this.currentSlide + 1;
        if (totalEl) totalEl.textContent = this.totalSlides;
        
        // Update progress bar
        const progress = document.querySelector('.progress');
        if (progress) {
            progress.style.width = `${((this.currentSlide + 1) / this.totalSlides) * 100}%`;
        }
        
        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        if (prevBtn) prevBtn.disabled = this.currentSlide === 0;
        if (nextBtn) nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        
        // Update presenter indicator
        this.updatePresenterIndicator();
        
        // Reset animations on current slide
        this.resetSlideAnimations();
    }

    updatePresenterIndicator() {
        const badge = document.querySelector('.presenter-badge');
        if (!badge) return;
        
        const isPresenter1 = this.presenterConfig[1].includes(this.currentSlide);
        badge.className = `presenter-badge ${isPresenter1 ? 'presenter-1' : 'presenter-2'}`;
        badge.innerHTML = `<i class="fas fa-user"></i> Expositor ${isPresenter1 ? '1' : '2'}`;
    }

    resetSlideAnimations() {
        const currentSlide = this.slides[this.currentSlide];
        if (!currentSlide) return;
        
        const animatedElements = currentSlide.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth; // Trigger reflow
            el.style.animation = '';
        });
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen error:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        sidebar?.classList.toggle('active');
    }

    // Timer functionality
    toggleTimer() {
        const display = document.querySelector('.timer-display');
        if (!display) return;
        
        display.classList.remove('hidden');
        
        if (this.timer.running) {
            clearInterval(this.timer.interval);
            this.timer.running = false;
            this.showToast('Timer pausado', 'info');
        } else {
            this.timer.interval = setInterval(() => {
                this.timer.seconds++;
                this.updateTimerDisplay();
            }, 1000);
            this.timer.running = true;
            this.showToast('Timer iniciado', 'success');
        }
    }

    resetTimer() {
        clearInterval(this.timer.interval);
        this.timer.running = false;
        this.timer.seconds = 0;
        this.updateTimerDisplay();
        this.showToast('Timer reiniciado', 'info');
    }

    updateTimerDisplay() {
        const display = document.getElementById('timerDisplay');
        if (!display) return;
        
        const minutes = Math.floor(this.timer.seconds / 60);
        const seconds = this.timer.seconds % 60;
        display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // Interactive elements
    initInteractiveElements() {
        this.initWorkflowDemo();
        this.initCopyButtons();
        this.initTooltips();
        this.initCounters();
    }

    initWorkflowDemo() {
        const runBtn = document.getElementById('runDemo');
        const resetBtn = document.getElementById('resetDemo');
        const nodes = document.querySelectorAll('.workflow-node');
        const log = document.getElementById('executionLog');
        
        if (!runBtn || !nodes.length) return;
        
        runBtn.addEventListener('click', () => this.runWorkflowDemo(nodes, log));
        resetBtn?.addEventListener('click', () => this.resetWorkflowDemo(nodes, log));
    }

    runWorkflowDemo(nodes, log) {
        if (log) {
            log.classList.remove('hidden');
            log.querySelector('.log-content').innerHTML = '';
        }
        
        nodes.forEach(node => node.classList.remove('active'));
        
        const steps = [
            { node: 0, message: '⚡ Webhook recibido...', delay: 0 },
            { node: 1, message: '✓ Datos validados correctamente', delay: 800 },
            { node: 2, message: '💾 Guardando en base de datos...', delay: 1600 },
            { node: 3, message: '📧 Notificación enviada!', delay: 2400 }
        ];
        
        steps.forEach(step => {
            setTimeout(() => {
                nodes.forEach(n => n.classList.remove('active'));
                nodes[step.node]?.classList.add('active');
                this.addLogEntry(log, step.message, step.node === steps.length - 1 ? 'success' : 'processing');
            }, step.delay);
        });
        
        setTimeout(() => {
            this.addLogEntry(log, '✅ Workflow completado exitosamente!', 'success');
            this.showToast('Demo ejecutado correctamente', 'success');
        }, 3200);
    }

    resetWorkflowDemo(nodes, log) {
        nodes.forEach(node => node.classList.remove('active'));
        if (log) {
            log.classList.add('hidden');
            log.querySelector('.log-content').innerHTML = '';
        }
    }

    addLogEntry(log, message, type = 'info') {
        if (!log) return;
        const content = log.querySelector('.log-content');
        const time = new Date().toLocaleTimeString();
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `<span>[${time}]</span> ${message}`;
        content.appendChild(entry);
        content.scrollTop = content.scrollHeight;
    }

    initCopyButtons() {
        document.querySelectorAll('.copy-terminal, .code-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.querySelector('code')?.textContent || 
                            btn.closest('.terminal-body')?.textContent.replace(/\$/g, '').trim();
                if (text) {
                    navigator.clipboard.writeText(text).then(() => {
                        this.showToast('Copiado al portapapeles', 'success');
                    }).catch(err => {
                        console.log('Copy error:', err);
                    });
                }
            });
        });
    }

    initTooltips() {
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.querySelector('.feature-tooltip')?.classList.add('visible');
            });
            card.addEventListener('mouseleave', () => {
                card.querySelector('.feature-tooltip')?.classList.remove('visible');
            });
        });
    }

    initCounters() {
        const observerOptions = { threshold: 0.5 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => this.animateCounter(counter));
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.stats-row').forEach(row => {
            observer.observe(row);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.target || element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const update = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        };
        
        update();
    }

    showToast(message, type = 'info') {
        const container = document.querySelector('.toast-container') || this.createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.presentation = new Presentation();
});

// Prevent context menu on long press (mobile)
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.slide')) {
        e.preventDefault();
    }
});

// ============================================
// HERO SLIDER MODULE
// Manages the hero section slider
// ============================================

export class HeroSlider {
  constructor(interval = 5000) {
    this.slides = document.querySelectorAll('.slide');
    this.currentSlide = 0;
    this.interval = interval;
    this.init();
  }

  init() {
    this.startAutoSlide();
    this.attachButtonListeners();
  }

  showSlide(index) {
    this.slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
      }
    });
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.showSlide(this.currentSlide);
  }

  startAutoSlide() {
    setInterval(() => this.nextSlide(), this.interval);
  }

  attachButtonListeners() {
    const buttons = document.querySelectorAll('.slide-btn');
    
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const targetSection = document.getElementById('bestsellers-section');
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
}

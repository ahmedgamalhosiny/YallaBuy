// ============================================
// NAVIGATION MODULE
// Manages mobile menu and navigation states
// ============================================

export class NavigationManager {
  constructor() {
    this.menuBtn = document.getElementById('menuBtn');
    this.navMenu = document.getElementById('navMenu');
    this.navLinks = document.querySelectorAll('#navMenu a');
    this.init();
  }

  init() {
    this.attachEventListeners();
    this.setInitialActive();
  }

  toggleMenu() {
    this.navMenu.classList.toggle('active');
  }

  closeMenu() {
    this.navMenu.classList.remove('active');
  }

  setActiveLink(link) {
    this.navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  }

  setInitialActive() {
    const hash = location.hash;
    if (!hash) return;

    const match = document.querySelector(`#navMenu a[href="${hash}"]`);
    if (match) {
      this.navLinks.forEach(l => l.classList.remove('active'));
      match.classList.add('active');
    }
  }

  attachEventListeners() {

    this.menuBtn.addEventListener('click', () => this.toggleMenu());


    document.addEventListener('click', (e) => {
      if (!this.navMenu.contains(e.target) && !this.menuBtn.contains(e.target)) {
        this.closeMenu();
      }
    });


    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        this.setActiveLink(e.currentTarget);
        if (this.navMenu.classList.contains('active')) {
          this.closeMenu();
        }
      });
    });
  }
}

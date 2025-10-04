// ============================================
// FOOTER MODULE
// Manages footer social links
// ============================================

export class FooterManager {
  constructor() {
    this.init();
  }

  init() {
    this.attachSocialLinks();
  }

  attachSocialLinks() {
    document.querySelectorAll('.footer-social .social-icons a').forEach(icon => {
      icon.addEventListener('click', (e) => {
        e.preventDefault();
        window.open(icon.href, '_blank');
      });
    });
  }
}

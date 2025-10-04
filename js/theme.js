// ============================================
// THEME MODULE
// Manages light/dark theme switching
// ============================================

import { Storage } from './storage.js';

export class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('themeToggle');
    this.themeIcon = document.getElementById('themeIcon');
    this.init();
  }

  init() {
    this.loadSavedTheme();
    this.attachEventListeners();
  }

  loadSavedTheme() {
    if (Storage.get('theme') === 'dark') {
      document.body.classList.add('dark');
      this.themeIcon.className = 'fa-solid fa-sun';
    }
  }

  toggleTheme() {
    document.body.classList.toggle('dark');
    
    if (document.body.classList.contains('dark')) {
      this.themeIcon.className = 'fa-solid fa-sun';
      Storage.set('theme', 'dark');
    } else {
      this.themeIcon.className = 'fa-solid fa-moon';
      Storage.set('theme', 'light');
    }
  }

  attachEventListeners() {
    this.themeToggle.addEventListener('click', () => this.toggleTheme());
  }
}

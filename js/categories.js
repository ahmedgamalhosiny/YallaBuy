// ============================================
// CATEGORIES MODULE
// Manages category filtering
// ============================================

import { API } from './api.js';
import { UI } from './ui.js';

export class CategoriesManager {
  constructor(productsManager) {
    this.productsManager = productsManager;
    this.container = document.getElementById('categories');
  }

  async init() {
    try {
      const categories = await API.getCategories();
      this.displayCategories(['all', ...categories]);
    } catch (error) {
      console.error('Error initializing categories:', error);
    }
  }

  displayCategories(categories) {
    this.container.innerHTML = '';

    categories.forEach(category => {
      const btn = document.createElement('button');
      btn.textContent = UI.capitalizeFirst(category);
      btn.classList.add('category-btn');

      if (category === 'all') {
        btn.classList.add('active');
      }

      btn.addEventListener('click', () => {
        this.selectCategory(category);
      });

      this.container.appendChild(btn);
    });
  }

  selectCategory(category) {
    this.highlightActiveCategory(category);
    this.productsManager.setCategory(category);
  }

  highlightActiveCategory(category) {
    const buttons = this.container.querySelectorAll('button');
    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.textContent.toLowerCase() === category) {
        btn.classList.add('active');
      }
    });
  }
}

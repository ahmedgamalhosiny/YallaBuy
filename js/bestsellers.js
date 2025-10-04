// ============================================
// BESTSELLERS MODULE
// Manages bestsellers section
// ============================================

import { API } from './api.js';

export class BestsellersManager {
  constructor() {
    this.container = document.getElementById('bestsellerGrid');
  }

  async init() {
    try {
      const bestsellers = await API.getBestsellers(4);
      this.displayBestsellers(bestsellers);
    } catch (error) {
      this.showError();
    }
  }

  displayBestsellers(products) {
    this.container.innerHTML = '';

    products.forEach((product, index) => {
      const card = document.createElement('div');
      card.className = 'grid-card';

      card.innerHTML = `
        <div class="rank-badge">#${index + 1}</div>
        <div class="card-image">
          <div class="price-badge">$${product.price}</div>
          <img src="${product.image}" alt="${product.title}" loading="lazy">
        </div>
      `;

      this.container.appendChild(card);
    });
  }

  showError() {
    this.container.innerHTML = `
      <p style="text-align: center; color: var(--muted); grid-column: 1/-1;">
        Could not load bestsellers.
      </p>
    `;
  }
}

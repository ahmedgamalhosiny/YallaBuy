// ============================================
// PRODUCTS MODULE
// Manages product display and filtering
// ============================================

import { API } from './api.js';
import { UI } from './ui.js';

export class ProductsManager {
  constructor(cartManager) {
    this.cartManager = cartManager;
    this.productsContainer = document.getElementById('productsContainer');
    this.searchInput = document.getElementById('searchInput');
    this.allProducts = [];
    this.filteredCategory = 'all';
  }

  async init() {
    try {
      this.allProducts = await API.getProducts();
      this.filterAndDisplay();
      this.attachSearchListener();
    } catch (error) {
      this.showError();
    }
  }

  filterAndDisplay() {
    const searchTerm = this.searchInput.value.toLowerCase();

    const filtered = this.allProducts.filter(product => {
      const matchesCategory = this.filteredCategory === 'all' || 
                              product.category === this.filteredCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    this.displayProducts(filtered);
  }

  displayProducts(products) {
    this.productsContainer.innerHTML = '';

    if (products.length === 0) {
      this.productsContainer.innerHTML = `
        <p style="text-align: center; color: var(--muted); grid-column: 1/-1;">
          No products found.
        </p>
      `;
      return;
    }

    products.forEach(product => {
      const card = this.createProductCard(product);
      this.productsContainer.appendChild(card);
    });

    this.attachProductEventListeners();
  }

  createProductCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');

    const rating = product.rating?.rate || 0;
    const stars = UI.generateStars(rating);

    const isInWishlist = this.cartManager.isInWishlist(product.id);
    const heartIcon = isInWishlist ? 'fas' : 'far';
    const wishlistActive = isInWishlist ? 'active' : '';

    card.innerHTML = `
      <div class="imgwrap">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>

      <div class="pinfo">
        <span class="category-tag">${product.category}</span>
        <div class="title">${product.title}</div>

        <div class="rating">
          <div class="stars">${stars}</div>
          <span class="rating-number">${rating.toFixed(1)}</span>
          <span class="rating-count">(${product.rating?.count || 0})</span>
        </div>

        <div class="price-row">
          <div class="price">$${product.price}</div>
        </div>

        <div class="card-actions">
          <button class="cart-btn" data-id="${product.id}">
            <i class="fas fa-shopping-cart"></i>
            Add to Cart
          </button>
          <button class="wishlist-btn ${wishlistActive}" data-id="${product.id}" title="Add to Wishlist">
            <i class="${heartIcon} fa-heart"></i>
          </button>
        </div>
      </div>
    `;

    return card;
  }

  attachProductEventListeners() {

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const icon = btn.querySelector('i');
        const isNowInWishlist = this.cartManager.toggleWishlist(id);

        if (isNowInWishlist) {
          icon.className = 'fas fa-heart';
          btn.classList.add('active');
          UI.showToast('Added to wishlist');
        } else {
          icon.className = 'far fa-heart';
          btn.classList.remove('active');
          UI.showToast('Removed from wishlist');
        }
      });
    });

    document.querySelectorAll('.cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const productId = btn.dataset.id;
        const product = this.allProducts.find(p => p.id == productId);
        
        if (product) {
          this.cartManager.addToCart(product);
          
          const icon = btn.querySelector('i');
          const originalHTML = btn.innerHTML;
          
          icon.className = 'fas fa-check';
          btn.innerHTML = '<i class="fas fa-check"></i> Added!';
          
          UI.showToast('Added to cart successfully!');
          
          setTimeout(() => {
            btn.innerHTML = originalHTML;
          }, 2000);
        }
      });
    });
  }

  attachSearchListener() {
    this.searchInput.addEventListener('input', () => this.filterAndDisplay());
  }

  setCategory(category) {
    this.filteredCategory = category;
    this.filterAndDisplay();
  }

  showError() {
    this.productsContainer.innerHTML = `
      <p style="text-align: center; color: var(--muted); grid-column: 1/-1;">
        Could not load products.
      </p>
    `;
  }
}

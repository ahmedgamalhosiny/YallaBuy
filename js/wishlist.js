// ============================================
// WISHLIST PAGE
// Displays and manages wishlist items
// ============================================

import { ThemeManager } from './theme.js';
import { NavigationManager } from './navigation.js';
import { CartManager } from './cart.js';
import { API } from './api.js';
import { UI } from './ui.js';
import { FooterManager } from './footer.js';

class WishlistPage {
  constructor() {
    this.container = document.getElementById('wishlistContainer');
    this.cartManager = new CartManager();
    this.wishlistIds = this.cartManager.getWishlist();
    this.init();
  }

  async init() {
    new ThemeManager();
    new NavigationManager();
    new FooterManager();

    if (this.wishlistIds.length === 0) {
      this.showEmptyState();
      return;
    }

    try {
      const allProducts = await API.getProducts();
      const wishlistProducts = allProducts.filter(p => 
        this.wishlistIds.includes(p.id.toString())
      );
      this.displayWishlist(wishlistProducts);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      this.showError();
    }
  }

  displayWishlist(products) {
    this.container.innerHTML = '';

    products.forEach(product => {
      const card = this.createWishlistCard(product);
      this.container.appendChild(card);
    });

    this.attachEventListeners();
  }

  createWishlistCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');

    const rating = product.rating?.rate || 0;
    const stars = UI.generateStars(rating);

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
          <button class="add-to-cart-btn" data-id="${product.id}">
            <i class="fas fa-shopping-cart"></i>
            Add to Cart
          </button>
          <button class="remove-wishlist-btn" data-id="${product.id}">
            <i class="fas fa-trash"></i>
            Remove
          </button>
        </div>
      </div>
    `;

    return card;
  }

  attachEventListeners() {
    document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const productId = btn.dataset.id;
        this.cartManager.toggleWishlist(productId);
        
        const card = btn.closest('.product-card');
        card.style.transition = 'all 0.3s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
          card.remove();
          
          if (document.querySelectorAll('.product-card').length === 0) {
            this.showEmptyState();
          }
        }, 300);

        UI.showToast('Removed from wishlist');
      });
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const productId = btn.dataset.id;
        
        try {
          const allProducts = await API.getProducts();
          const product = allProducts.find(p => p.id == productId);
          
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
        } catch (error) {
          console.error('Error adding to cart:', error);
          UI.showToast('Failed to add to cart');
        }
      });
    });
  }

  showEmptyState() {
    this.container.innerHTML = `
      <div class="empty-wishlist">
        <i class="far fa-heart"></i>
        <h2>Your Wishlist is Empty</h2>
        <p>Save your favorite items here for later!</p>
        <a href="index.html#products">Browse Products</a>
      </div>
    `;
  }

  showError() {
    this.container.innerHTML = `
      <div class="empty-wishlist">
        <i class="fas fa-exclamation-triangle"></i>
        <h2>Unable to Load Wishlist</h2>
        <p>Please try again later.</p>
        <a href="index.html">Go Home</a>
      </div>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new WishlistPage());
} else {
  new WishlistPage();
}
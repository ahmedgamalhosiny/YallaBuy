// ============================================
// CART PAGE
// Displays and manages shopping cart
// ============================================

import { ThemeManager } from './theme.js';
import { NavigationManager } from './navigation.js';
import { CartManager } from './cart.js';
import { Storage } from './storage.js';
import { UI } from './ui.js';
import { FooterManager } from './footer.js';

class CartPage {
  constructor() {
    this.layout = document.getElementById('cartLayout');
    this.cartManager = new CartManager();
    this.cart = this.cartManager.getCart();
    this.init();
  }

  init() {
    new ThemeManager();
    new NavigationManager();
    new FooterManager();

    this.render();
  }

  render() {
    if (this.cart.length === 0) {
      this.showEmptyCart();
      return;
    }

    this.layout.innerHTML = `
      <div class="cart-items-section">
        <div class="cart-grid" id="cartGrid"></div>
      </div>
      
      <div class="cart-summary">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal:</span>
          <span id="subtotal">$0.00</span>
        </div>
        <div class="summary-row">
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row total">
          <span>Total:</span>
          <span id="total">$0.00</span>
        </div>
        <a href="checkout.html" class="checkout-btn">
          <i class="fas fa-lock"></i>
          Proceed to Checkout
        </a>
        <a href="index.html#products" class="continue-btn">
          <i class="fas fa-arrow-left"></i>
          Continue Shopping
        </a>
      </div>
    `;

    this.displayCartItems();
    this.updateSummary();
  }

  displayCartItems() {
    const cartGrid = document.getElementById('cartGrid');
    cartGrid.innerHTML = '';

    this.cart.forEach(item => {
      const card = this.createCartCard(item);
      cartGrid.appendChild(card);
    });

    this.attachEventListeners();
  }

  createCartCard(item) {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.dataset.id = item.id;

    const itemTotal = (item.price * item.quantity).toFixed(2);

    card.innerHTML = `
      <div class="imgwrap">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
      </div>

      <div class="pinfo">
        <span class="category-tag">${item.category || 'Product'}</span>
        <div class="title">${item.title}</div>

        <div class="price-row">
          <div class="price">$${item.price}</div>
          <div class="quantity">
            <button class="qty-btn minus" data-id="${item.id}">
              <i class="fas fa-minus"></i>
            </button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn plus" data-id="${item.id}">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>

        <div class="card-actions">
          <button class="remove-cart-btn" data-id="${item.id}">
            <i class="fas fa-trash"></i>
            Remove
          </button>
          <div class="price" style="margin-left: auto;">
            Subtotal: $<span class="item-subtotal">${itemTotal}</span>
          </div>
        </div>
      </div>
    `;

    return card;
  }

  attachEventListeners() {
    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.updateQuantity(id, 1);
      });
    });

    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.updateQuantity(id, -1);
      });
    });

    document.querySelectorAll('.remove-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.removeItem(id);
      });
    });
  }

  updateQuantity(productId, change) {
    const item = this.cart.find(i => i.id == productId);
    
    if (item) {
      item.quantity += change;
      
      if (item.quantity <= 0) {
        this.removeItem(productId);
        return;
      }

      Storage.set('cart', this.cart);
      this.cartManager.updateCartCount();
      
      const card = document.querySelector(`.product-card[data-id="${productId}"]`);
      const qtySpan = card.querySelector('.qty-value');
      const subtotalSpan = card.querySelector('.item-subtotal');
      
      qtySpan.textContent = item.quantity;
      subtotalSpan.textContent = (item.price * item.quantity).toFixed(2);
      
      this.updateSummary();
      UI.showToast('Quantity updated');
    }
  }

  removeItem(productId) {
    const card = document.querySelector(`.product-card[data-id="${productId}"]`);
    
    card.style.transition = 'all 0.3s ease';
    card.style.opacity = '0';
    card.style.transform = 'translateX(-20px)';
    
    setTimeout(() => {
      this.cart = this.cart.filter(item => item.id != productId);
      Storage.set('cart', this.cart);
      this.cartManager.cart = this.cart;
      this.cartManager.updateCartCount();
      
      card.remove();
      
      if (this.cart.length === 0) {
        this.showEmptyCart();
      } else {
        this.updateSummary();
      }
      
      UI.showToast('Item removed from cart');
    }, 300);
  }

  updateSummary() {
    const subtotal = this.cart.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `$${subtotal.toFixed(2)}`;
  }

  showEmptyCart() {
    this.layout.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <h2>Your Cart is Empty</h2>
        <p>Add some products to get started!</p>
        <a href="index.html#products">Browse Products</a>
      </div>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CartPage());
} else {
  new CartPage();
}
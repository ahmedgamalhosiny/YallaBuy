// ============================================
// CHECKOUT PAGE (SIMPLIFIED)
// Handles checkout form and order submission
// ============================================

import { ThemeManager } from './theme.js';
import { NavigationManager } from './navigation.js';
import { CartManager } from './cart.js';
import { Storage } from './storage.js';
import { FooterManager } from './footer.js';

class CheckoutPage {
  constructor() {
    this.layout = document.getElementById('checkoutLayout');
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
      <div class="checkout-form-section">
        <form id="checkoutForm">
          <div class="form-section">
            <h2><i class="fas fa-user"></i> Your Information</h2>
            
            <div class="form-group">
              <label for="fullName">Full Name *</label>
              <input type="text" id="fullName" required>
              <span class="error-message" id="nameError">Name is required</span>
            </div>
            
            <div class="form-group">
              <label for="email">Email *</label>
              <input type="email" id="email" required>
              <span class="error-message" id="emailError">Valid email is required</span>
            </div>
            
            <div class="form-group">
              <label for="address">Address *</label>
              <input type="text" id="address" required>
              <span class="error-message" id="addressError">Address is required</span>
            </div>

            <div class="form-group">
              <label>Payment Method *</label>
              <div style="display: flex; gap: 20px; margin-top: 8px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="radio" name="payment" value="cash" checked>
                  <i class="fas fa-money-bill-wave"></i> Cash
                </label>
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="radio" name="payment" value="visa">
                  <i class="fab fa-cc-visa"></i> Visa
                </label>
              </div>
            </div>

            <div class="form-group" id="cardGroup" style="display: none;">
              <label for="cardNumber">Card Number *</label>
              <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19">
              <span class="error-message" id="cardError">Valid card number is required</span>
            </div>
          </div>

          <button type="submit" class="submit-btn">
            <i class="fas fa-check"></i>
            Place Order
          </button>
        </form>
      </div>

      <div class="order-summary-section">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Items:</span>
          <span id="itemCount">0</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row total">
          <span>Total:</span>
          <span id="summaryTotal">$0.00</span>
        </div>
      </div>
    `;

    this.updateSummary();
    this.attachFormListener();
    this.attachPaymentListener();
  }

  updateSummary() {
    const total = this.cart.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
    const itemCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('itemCount').textContent = itemCount;
  }

  attachPaymentListener() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardGroup = document.getElementById('cardGroup');
    const cardInput = document.getElementById('cardNumber');

    paymentRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (radio.value === 'visa') {
          cardGroup.style.display = 'block';
          cardInput.required = true;
        } else {
          cardGroup.style.display = 'none';
          cardInput.required = false;
          cardInput.value = '';
          cardInput.classList.remove('error');
          document.getElementById('cardError').classList.remove('show');
        }
      });
    });


    cardInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\s/g, '');
      let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
      e.target.value = formattedValue;
      
      cardInput.classList.remove('error');
      document.getElementById('cardError').classList.remove('show');
    });
  }

  attachFormListener() {
    const form = document.getElementById('checkoutForm');
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"]');

    inputs.forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const errorMsg = document.getElementById(`${input.id}Error`);
        if (errorMsg) errorMsg.classList.remove('show');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.validateForm()) {
        this.submitOrder();
      }
    });
  }

  validateForm() {
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const address = document.getElementById('address');
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const cardNumber = document.getElementById('cardNumber');
    let isValid = true;

    if (name.value.trim().length < 2) {
      name.classList.add('error');
      document.getElementById('nameError').classList.add('show');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add('error');
      document.getElementById('emailError').classList.add('show');
      isValid = false;
    }

    if (address.value.trim().length < 5) {
      address.classList.add('error');
      document.getElementById('addressError').classList.add('show');
      isValid = false;
    }


    if (paymentMethod === 'visa') {
      const cardDigits = cardNumber.value.replace(/\s/g, '');
      if (cardDigits.length !== 16 || !/^\d+$/.test(cardDigits)) {
        cardNumber.classList.add('error');
        document.getElementById('cardError').classList.add('show');
        isValid = false;
      }
    }

    return isValid;
  }

  submitOrder() {
    const form = document.getElementById('checkoutForm');
    const submitBtn = form.querySelector('.submit-btn');
    const email = document.getElementById('email').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const total = this.cart.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    setTimeout(() => {
      Storage.remove('cart');
      this.cartManager.cart = [];
      this.cartManager.updateCartCount();
      this.showSuccessModal(email, total, paymentMethod);
    }, 1500);
  }

  showSuccessModal(email, total, paymentMethod) {
    const modal = document.getElementById('successModal');
    const paymentText = paymentMethod === 'cash' ? 'Cash on Delivery' : 'Visa Card';
    
    document.getElementById('confirmEmail').textContent = email;
    document.getElementById('confirmTotal').textContent = total.toFixed(2);
    
    const modalContent = modal.querySelector('.modal-content');
    const existingPayment = modalContent.querySelector('.confirm-payment');
    if (existingPayment) existingPayment.remove();
    
    const paymentInfo = document.createElement('p');
    paymentInfo.className = 'confirm-payment';
    paymentInfo.style.color = 'var(--muted)';
    paymentInfo.textContent = `Payment: ${paymentText}`;
    modalContent.insertBefore(paymentInfo, modalContent.querySelector('.confirm-total'));
    
    modal.classList.add('show');

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        window.location.href = 'index.html';
      }
    });
  }

  showEmptyCart() {
    this.layout.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <h2>Your Cart is Empty</h2>
        <p>Add some products before checking out!</p>
        <a href="index.html#products">Browse Products</a>
      </div>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CheckoutPage());
} else {
  new CheckoutPage();
}
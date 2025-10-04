// ============================================
// CART & WISHLIST MODULE
// Manages cart and wishlist operations
// ============================================

import { Storage } from './storage.js';

export class CartManager {
  constructor() {
    this.cart = Storage.get('cart', []);
    this.wishlist = Storage.get('wishlist', []);
    this.updateCounts();
  }


  addToCart(product) {
    const existingItem = this.cart.find(item => item.id == product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    
    Storage.set('cart', this.cart);
    this.updateCartCount();
  }

  getCart() {
    return this.cart;
  }

  updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
      cartCount.textContent = this.cart.length;
    }
  }


  toggleWishlist(productId) {
    const id = productId.toString();
    const isInWishlist = this.wishlist.includes(id);

    if (isInWishlist) {
      this.wishlist = this.wishlist.filter(item => item !== id);
    } else {
      this.wishlist.push(id);
    }

    Storage.set('wishlist', this.wishlist);
    this.updateWishlistCount();
    
    return !isInWishlist;
  }

  isInWishlist(productId) {
    return this.wishlist.includes(productId.toString());
  }

  getWishlist() {
    return this.wishlist;
  }

  updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
      wishlistCount.textContent = this.wishlist.length;
    }
  }

  updateCounts() {
    this.updateCartCount();
    this.updateWishlistCount();
  }
}

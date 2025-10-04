// ============================================
// MAIN APP
// Application entry point - initializes all modules
// ============================================

import { ThemeManager } from './theme.js';
import { NavigationManager } from './navigation.js';
import { CartManager } from './cart.js';
import { HeroSlider } from './slider.js';
import { BestsellersManager } from './bestsellers.js';
import { ProductsManager } from './products.js';
import { CategoriesManager } from './categories.js';
import { FooterManager } from './footer.js';

class App {
  constructor() {
    this.init();
  }

  init() {
    new ThemeManager();
    new NavigationManager();
    
    const cartManager = new CartManager();
    const productsManager = new ProductsManager(cartManager);
    const categoriesManager = new CategoriesManager(productsManager);
    new HeroSlider(5000);
    new FooterManager();
    this.loadContent(categoriesManager, productsManager);
  }

  async loadContent(categoriesManager, productsManager) {
    const bestsellersManager = new BestsellersManager();
    await Promise.all([
      categoriesManager.init(),
      productsManager.init(),
      bestsellersManager.init()
    ]);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new App());
} else {
  new App();
}

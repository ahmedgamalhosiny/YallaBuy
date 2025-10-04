// ============================================
// API MODULE
// Handles all API calls to FakeStoreAPI
// ============================================

const API_BASE = 'https://fakestoreapi.com';

export const API = {
  async getProducts() {
    try {
      const response = await fetch(`${API_BASE}/products`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  async getCategories() {
    try {
      const response = await fetch(`${API_BASE}/products/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  async getBestsellers(limit = 4) {
    try {
      const products = await this.getProducts();
      return products
        .sort((a, b) => b.rating.rate - a.rating.rate)
        .slice(0, limit);
    } catch (error) {
      console.error('Error fetching bestsellers:', error);
      throw error;
    }
  }
};

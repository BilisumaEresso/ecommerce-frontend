// src/services/apiHelpers.js
import api from "./api";

// Auth endpoints
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response; // Just return the response, let AuthContext handle the data
  },

  signup: async (userData) => {
    const response = await api.post("/auth/signup", userData);
    return response;
  },

  updateProfile: (profileData) => api.put("/auth/update", profileData),

  changePassword: (passwordData) =>
    api.put("/auth/change-password", passwordData),

  getProfile: () => api.get("/auth"),
};

// Product endpoints
export const productAPI = {
  getAll: (params = {}) => api.get("/product", { params }),

  getById: (id) => api.get(`/product/${id}`),

  aiSearch: (query) => api.get("/product/ai-search", { params: { q: query } }),

  getByCategory: (categoryId) => api.get(`/product/category/${categoryId}`),

  addReview: (productId, reviewData) =>
    api.post(`/product/${productId}/review`, reviewData),
};

// Category endpoints
export const categoryAPI = {
  getAll: () => api.get("/category"),
};

// AI endpoints
export const aiAPI = {
  getRecommendations: () => api.get("/ai/recommend"),

  getTrends: () => api.get("/ai/trends"),

  generateTrends: () => api.post("/ai/trends"),
};

// Cart endpoints
export const cartAPI = {
  getCart: () => api.get("/cart"),

  addToCart: (item) => api.post("/cart", item),

  updateCartItem: (itemId, quantity) =>
    api.put(`/cart/${itemId}`, { quantity }),

  removeFromCart: (itemId) => api.delete(`/cart/${itemId}`),

  clearCart: () => api.delete("/cart/clear"),
};

// Order endpoints
export const orderAPI = {
  getAll: () => api.get("/order"),

  create: (orderData) => api.post("/order", orderData),
};

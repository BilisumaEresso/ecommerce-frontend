// src/services/apiHelpers.js
import api from "./api";

/* =========================
   AUTH ENDPOINTS
   NOTE: Token is attached via Axios interceptor
========================= */
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),

  signup: (userData) => api.post("/auth/signup", userData),

  updateProfile: (profileData) => api.put("/auth/update", profileData),

  changePassword: (passwordData) =>
    api.put("/auth/change-password", passwordData),

  // Protected endpoint: returns authenticated user's profile
  getProfile: () => api.get("/auth"),
};

/* =========================
   PRODUCT ENDPOINTS
========================= */
export const productAPI = {
  getAll: () => api.get("/product"),

  getById: (id) => api.get(`/product/${id}`),

  getByCategory: (categoryId) => api.get(`/product/category/${categoryId}`),

  aiSearch: (query) => api.get(`/product/ai-search?q=${query}`),

  addReview: (productId, reviewData) =>
    api.post(`/product/${productId}/review`, reviewData),

  getReview: (productId) => api.get(`/product/${productId}/reviews`),

  deleteReview: (productId) => api.delete(`/product/${productId}/review`),
};

/* =========================
   CATEGORY ENDPOINTS
========================= */
export const categoryAPI = {
  getAll: () => api.get("/category"),
};

/* =========================
   AI ENDPOINTS
   GET  -> read trends
   POST -> regenerate trends
========================= */
export const aiAPI = {
  getRecommendations: () => api.get("/ai/recommend"),

  getTrends: () => api.get("/ai/trends"),

  generateTrends: () => api.post("/ai/trends"),
};

/* =========================
   CART ENDPOINTS
   item = { productId, quantity }
========================= */
export const cartAPI = {
  getCart: () => api.get("/cart/user"),

  addToCart: (item) => api.post("/cart", item),

  updateCartItem: (itemId, quantity) =>
    api.patch(`/cart/${itemId}`, { newQuantity: quantity }),

  removeFromCart: (itemId) => api.delete(`/cart/product/${itemId}`),

  clearCart: () => api.delete("/cart"),
};

/* =========================
   ORDER ENDPOINTS
========================= */
export const orderAPI = {
  getAll: () => api.get("/order"),

  create: (orderData) => api.post("/order", orderData),
   
  payNow: (orderId) =>api.post("/order/payment",{id:orderId})
};

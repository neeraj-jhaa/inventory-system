import axios from "axios";

// Uses REACT_APP_API_URL env var (set at build time via Docker ARG), falls back to localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================
// PRODUCTS API
// ==========================
export const productApi = {
  getAll: () => api.get("/products").then(r => r.data),
  getById: (id) => api.get(`/products/${id}`).then(r => r.data),
  create: (product) => api.post("/products", product).then(r => r.data),
  update: (id, product) => api.put(`/products/${id}`, product).then(r => r.data),
  delete: (id) => api.delete(`/products/${id}`),
};

// ==========================
// CUSTOMERS API
// ==========================
export const customerApi = {
  getAll: () => api.get("/customers").then(r => r.data),
  getById: (id) => api.get(`/customers/${id}`).then(r => r.data),
  create: (customer) => api.post("/customers", customer).then(r => r.data),
  update: (id, customer) => api.put(`/customers/${id}`, customer).then(r => r.data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// ==========================
// ORDERS API
// ==========================
export const orderApi = {
  getAll: () => api.get("/orders").then(r => r.data),
  getById: (id) => api.get(`/orders/${id}`).then(r => r.data),
  // payload: { customer_id, items: [{product_id, quantity}], notes? }
  create: (order) => api.post("/orders", order).then(r => r.data),
  delete: (id) => api.delete(`/orders/${id}`),
};

// ==========================
// DASHBOARD API
// ==========================
export const dashboardApi = {
  getStats: () => api.get("/dashboard/stats").then(r => r.data),
};

export default api;

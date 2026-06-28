// src/services/api.js

import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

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
  getAll: async () => {
    const response = await api.get("/products");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  create: async (product) => {
    const response = await api.post("/products", product);
    return response.data;
  },

  update: async (id, product) => {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

// ==========================
// CUSTOMERS API
// ==========================

export const customerApi = {
  getAll: async () => {
    const response = await api.get("/customers");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  create: async (customer) => {
    const response = await api.post("/customers", customer);
    return response.data;
  },

  update: async (id, customer) => {
    const response = await api.put(`/customers/${id}`, customer);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/customers/${id}`);
    return response.data;
  },
};

// ==========================
// ORDERS API
// ==========================

export const orderApi = {
  getAll: async () => {
    const response = await api.get("/orders");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  create: async (order) => {
    const response = await api.post("/orders", order);
    return response.data;
  },

  update: async (id, order) => {
    const response = await api.put(`/orders/${id}`, order);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/orders/${id}`);
    return response.data;
  },
};

// ==========================
// DASHBOARD API
// ==========================

export const dashboardApi = {
  getStats: async () => {
    const response = await api.get("/dashboard");
    return response.data;
  },
};

// ==========================
// ORDER ITEMS API
// ==========================

export const orderItemApi = {
  getAll: async () => {
    const response = await api.get("/order-items");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/order-items/${id}`);
    return response.data;
  },

  create: async (item) => {
    const response = await api.post("/order-items", item);
    return response.data;
  },

  update: async (id, item) => {
    const response = await api.put(`/order-items/${id}`, item);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/order-items/${id}`);
    return response.data;
  },
};

export default api;
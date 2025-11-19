import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// 🔐 Add JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* =======================
     AUTH APIs
======================= */

// Signup
export const signup = (data) => API.post("/auth/signup", data);

// Signin
export const signin = (data) => API.post("/auth/signin", data);

// Send OTP for signup
export const sendOtp = (data) => API.post("/auth/send-otp", data);

// Forgot Password (send OTP)
export const sendResetOtp = (data) =>
  API.post("/auth/forgot-password", data);

// Reset Password
export const resetPassword = (data) =>
  API.post("/auth/reset-password", data);

/* =======================
     TRANSACTIONS APIs
======================= */

export const createTransaction = (data) => API.post("/transactions", data);

export const getTransactions = (params) =>
  API.get("/transactions", { params });

export const deleteTransaction = (id) =>
  API.delete(`/transactions/${id}`);

export const updateTransaction = (id, data) =>
  API.put(`/transactions/${id}`, data);

export const getSummary = () => API.get("/transactions/summary");

/* =======================
     CATEGORY APIs
======================= */

export const getCategories = () => API.get("/categories");

export const addCategory = (data) => API.post("/categories", data);

export const updateCategory = (id, data) =>
  API.put(`/categories/${id}`, data);

export const deleteCategory = (id) =>
  API.delete(`/categories/${id}`);

export default API;

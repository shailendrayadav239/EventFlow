import axios from "axios";

// the Vite proxy sends /api to our backend
export const register = (data) => axios.post("/api/auth/register", data);
export const login = (data) => axios.post("/api/auth/login", data);
export const forgotPassword = (data) =>
  axios.post("/api/auth/forgot-password", data);
export const verifyCode = (data) => axios.post("/api/auth/verify-code", data);
export const resetPassword = (data) =>
  axios.post("/api/auth/reset-password", data);

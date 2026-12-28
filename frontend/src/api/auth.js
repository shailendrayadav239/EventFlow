import axios from "axios";

// no full URL needed, the Vite proxy sends /api to our backend
export const register = (data) => axios.post("/api/auth/register", data);
export const login = (data) => axios.post("/api/auth/login", data);

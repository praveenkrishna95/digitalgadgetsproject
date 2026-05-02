import axios from "axios";

import { getStoredAuth } from "../utils/storage.js";

const baseURL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:8000/api");

const api = axios.create({
  baseURL
});

api.interceptors.request.use((config) => {
  const session = getStoredAuth();

  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }

  return config;
});

export default api;

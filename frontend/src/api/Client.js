import axios from "axios";

// Base URL of your FastAPI backend
const BASE_URL = "http://127.0.0.1:8000";

// Axios instance
const Client = axios.create({
  baseURL: BASE_URL,
});

// Attach token automatically if exists
Client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // JWT stored in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default Client;

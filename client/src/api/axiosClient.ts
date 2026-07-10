import axios from "axios";
import { API_BASE_URL } from "@/constants";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // sends httpOnly cookies
  headers: { "Content-Type": "application/json" },
});

let isRefreshing = false;
let pendingQueue: Array<() => void> = [];

axiosClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          pendingQueue.push(() => resolve(axiosClient(originalRequest)));
        });
      }

      isRefreshing = true;
      try {
        await axiosClient.post("/auth/refresh");
        pendingQueue.forEach((cb) => cb());
        pendingQueue = [];
        return axiosClient(originalRequest);
      } catch (refreshError) {
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;

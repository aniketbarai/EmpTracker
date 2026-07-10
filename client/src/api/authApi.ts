import axiosClient from "./axiosClient";

export const authApi = {
  login: (identifier: string, password: string) =>
    axiosClient.post("/auth/login", { identifier, password }).then((r) => r.data),
  logout: () => axiosClient.post("/auth/logout").then((r) => r.data),
  getMe: () => axiosClient.get("/auth/me").then((r) => r.data),
  createPassword: (email: string, newPassword: string) =>
    axiosClient.post("/auth/create-password", { email, newPassword }).then((r) => r.data),
  forgotPassword: (email: string) =>
    axiosClient.post("/auth/forgot-password", { email }).then((r) => r.data),
};

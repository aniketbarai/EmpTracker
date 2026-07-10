import axiosClient from "./axiosClient";

export const dashboardApi = {
  getEmployeeDashboard: () => axiosClient.get("/dashboard/employee").then((r) => r.data),
  getAdminDashboard: () => axiosClient.get("/dashboard/admin").then((r) => r.data),
};

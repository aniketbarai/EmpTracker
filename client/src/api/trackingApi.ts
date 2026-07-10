import axiosClient from "./axiosClient";

export const trackingApi = {
  clockIn: () => axiosClient.post("/tracking/clock-in").then((r) => r.data),
  clockOut: () => axiosClient.post("/tracking/clock-out").then((r) => r.data),
  startBreak: () => axiosClient.post("/tracking/break/start").then((r) => r.data),
  resumeFromBreak: () => axiosClient.post("/tracking/break/resume").then((r) => r.data),
  logIdle: (startTime: string, endTime: string, reason?: string) =>
    axiosClient.post("/tracking/idle", { startTime, endTime, reason }).then((r) => r.data),
};

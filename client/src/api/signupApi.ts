import axiosClient from "./axiosClient";

export const signupApi = {
  signup: (payload: {
    name: string;
    email: string;
    employeeId: string;
    password: string;
  }) => axiosClient.post("/auth/signup", payload).then((r) => r.data),
};


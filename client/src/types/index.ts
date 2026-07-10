export type Role = "super_admin" | "admin" | "hr" | "manager" | "employee";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isFirstLogin?: boolean;
  department?: { _id: string; name: string } | string;
  designation?: string;
  avatar?: string;
}

export interface Attendance {
  _id: string;
  employee: string;
  date: string;
  loginTime?: string;
  logoutTime?: string;
  workingHours: number;
  status: "present" | "half_day" | "absent" | "late";
}

export interface Productivity {
  _id: string;
  employee: string;
  date: string;
  loginDurationSeconds: number;
  idleDurationSeconds: number;
  breakDurationSeconds: number;
  productiveSeconds: number;
  productivityPercentage: number;
}

export interface Notification {
  _id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export type EmployeeStatus = "online" | "idle" | "on_break" | "offline";

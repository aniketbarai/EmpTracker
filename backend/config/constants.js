module.exports = {
  ROLES: {
    SUPER_ADMIN: "super_admin",
    ADMIN: "admin",
    HR: "hr",
    MANAGER: "manager",
    EMPLOYEE: "employee",
  },
  ATTENDANCE_STATUS: {
    PRESENT: "present",
    HALF_DAY: "half_day",
    ABSENT: "absent",
    LATE: "late",
  },
  ACTIVITY_STATUS: {
    ONLINE: "online",
    IDLE: "idle",
    ON_BREAK: "on_break",
    OFFLINE: "offline",
  },
  IDLE_THRESHOLD_MINUTES: Number(process.env.IDLE_THRESHOLD_MINUTES) || 5,
};

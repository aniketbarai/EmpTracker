import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Clock, BarChart3, Bell, Settings, Building2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/employees", label: "Employees", icon: Users },
  { to: "/admin/departments", label: "Departments", icon: Building2 },
  { to: "/admin/attendance", label: "Attendance", icon: Clock },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
];

const employeeLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/attendance", label: "Attendance", icon: Clock },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications", icon: Bell },
];

const Sidebar = () => {
  const { user } = useAuth();
  const isAdmin = ["admin", "hr", "manager", "super_admin"].includes(user?.role || "");
  const links = isAdmin ? adminLinks : employeeLinks;

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 border-r border-white/10 bg-cardsdark/40 backdrop-blur-glass p-4 flex flex-col">
      <div className="flex items-center gap-2 px-2 py-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
        <span className="font-semibold text-lg">WorkTrack</span>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                isActive ? "bg-primary/20 text-primary" : "text-textlight/70 hover:bg-white/5"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/settings"
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-textlight/70 hover:bg-white/5"
      >
        <Settings size={18} />
        Settings
      </NavLink>
    </aside>
  );
};

export default Sidebar;

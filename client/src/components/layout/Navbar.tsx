import React from "react";
import { Search, Bell, Moon } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-bgdark/70 backdrop-blur-glass">
      <div className="flex items-center gap-2 flex-1 max-w-md bg-white/5 rounded-xl px-3 py-2">
        <Search size={16} className="text-textlight/50" />
        <input
          placeholder="Search everywhere... (⌘K)"
          className="bg-transparent outline-none text-sm w-full placeholder:text-textlight/40"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl hover:bg-white/5">
          <Moon size={18} />
        </button>
        <button className="p-2 rounded-xl hover:bg-white/5 relative">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-danger" />
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-semibold">
            {user?.name?.[0] ?? "U"}
          </div>
          <div className="text-sm">
            <p className="font-medium leading-tight">{user?.name}</p>
            <p className="text-textlight/50 text-xs capitalize">{user?.role}</p>
          </div>
          <button onClick={() => logout()} className="ml-3 text-xs text-textlight/50 hover:text-danger">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

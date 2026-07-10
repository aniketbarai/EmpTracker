import React from "react";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = () => (
  <div className="flex min-h-screen bg-bgdark">
    <Sidebar />
    <div className="flex-1 flex flex-col">
      <Navbar />
      <motion.main
        className="flex-1 p-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Outlet />
      </motion.main>
    </div>
  </div>
);

export default DashboardLayout;

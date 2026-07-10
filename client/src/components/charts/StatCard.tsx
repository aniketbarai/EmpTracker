import React from "react";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: string;
}

const StatCard = ({ label, value, icon: Icon, accent = "text-primary" }: StatCardProps) => (
  <Card className="flex items-center justify-between">
    <div>
      <p className="text-sm text-textlight/60">{label}</p>
      <motion.p
        className="text-2xl font-semibold mt-1"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {value}
      </motion.p>
    </div>
    <div className={`p-3 rounded-xl bg-white/5 ${accent}`}>
      <Icon size={22} />
    </div>
  </Card>
);

export default StatCard;

import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({ title = "Nothing here yet", subtitle }: { title?: string; subtitle?: string }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center text-textlight/60">
    <Inbox size={40} className="mb-3 opacity-50" />
    <p className="font-medium">{title}</p>
    {subtitle && <p className="text-sm mt-1">{subtitle}</p>}
  </div>
);

export default EmptyState;

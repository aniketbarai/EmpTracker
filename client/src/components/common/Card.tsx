import React from "react";
import clsx from "clsx";

const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={clsx("glass-card p-6", className)}>{children}</div>
);

export default Card;

import React from "react";
import clsx from "clsx";

const Skeleton = ({ className }: { className?: string }) => (
  <div className={clsx("animate-pulse bg-white/10 rounded-xl", className)} />
);

export default Skeleton;

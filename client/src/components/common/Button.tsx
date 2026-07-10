import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  isLoading?: boolean;
}

const variantClasses: Record<string, string> = {
  primary: "bg-primary hover:bg-primary/90 text-white",
  secondary: "bg-secondary hover:bg-secondary/90 text-white",
  ghost: "bg-white/5 hover:bg-white/10 text-textlight",
  danger: "bg-danger hover:bg-danger/90 text-white",
};

const Button = ({ variant = "primary", isLoading, className, children, disabled, ...props }: ButtonProps) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      disabled={disabled || isLoading}
      className={clsx(
        "px-4 py-2.5 rounded-xl font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2",
        variantClasses[variant],
        className
      )}
      {...(props as any)}
    >
      {isLoading ? "Loading..." : children}
    </motion.button>
  );
};

export default Button;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/common/Button";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const user = await login(identifier, password);
      const isAdmin = ["admin", "hr", "manager", "super_admin"].includes(user.role);
      navigate(isAdmin ? "/admin" : "/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bgdark relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-sm p-8 relative z-10"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary mb-6" />
        <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
        <p className="text-textlight/60 text-sm mb-6">Sign in to track your workflow</p>

        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <label className="text-xs text-textlight/60 mb-1 block">Employee ID or Email</label>
        <input
          className="input-field w-full mb-4"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />

        <label className="text-xs text-textlight/60 mb-1 block">Password</label>
        <input
          type="password"
          className="input-field w-full mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" className="w-full" isLoading={isLoading}>
          Sign In
        </Button>

        <p className="text-center text-xs text-textlight/50 mt-4">
          <a href="/forgot-password" className="hover:text-primary">Forgot password?</a>
        </p>

        <p className="text-center text-xs text-textlight/50 mt-3">
          New here?{" "}
          <a href="/signup" className="hover:text-primary">
            Create an account
          </a>
        </p>
      </motion.form>
    </div>
  );
};

export default Login;

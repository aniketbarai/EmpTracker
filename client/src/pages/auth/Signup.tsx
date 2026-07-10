import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import { signupApi } from "@/api/signupApi";
import axiosClient from "@/api/axiosClient";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      await axiosClient.post("/auth/signup", {
        name,
        email,
        employeeId,
        password,
      });

      // After signup, send them to login
      navigate("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Signup failed");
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
        <h1 className="text-2xl font-semibold mb-1">Create account</h1>
        <p className="text-textlight/60 text-sm mb-6">Sign up to get started</p>

        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <label className="text-xs text-textlight/60 mb-1 block">Full name</label>
        <input
          className="input-field w-full mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="text-xs text-textlight/60 mb-1 block">Email</label>
        <input
          className="input-field w-full mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
        />

        <label className="text-xs text-textlight/60 mb-1 block">Employee ID</label>
        <input
          className="input-field w-full mb-4"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          required
        />

        <label className="text-xs text-textlight/60 mb-1 block">Password</label>
        <input
          type="password"
          className="input-field w-full mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label className="text-xs text-textlight/60 mb-1 block">Confirm password</label>
        <input
          type="password"
          className="input-field w-full mb-6"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <Button type="submit" className="w-full" isLoading={isLoading}>
          Sign Up
        </Button>

        <p className="text-center text-xs text-textlight/50 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="hover:text-primary">
            Login
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

export default Signup;


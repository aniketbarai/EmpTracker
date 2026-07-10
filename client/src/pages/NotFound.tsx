import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-bgdark text-center">
    <h1 className="text-6xl font-bold text-primary">404</h1>
    <p className="text-textlight/60 mt-2 mb-6">This page doesn't exist.</p>
    <Link to="/" className="btn-primary">Go home</Link>
  </div>
);

export default NotFound;

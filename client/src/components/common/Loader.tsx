import React from "react";

const Loader = ({ size = 24 }: { size?: number }) => (
  <div
    className="animate-spin rounded-full border-2 border-white/20 border-t-primary"
    style={{ width: size, height: size }}
  />
);

export default Loader;

import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface Point {
  date: string;
  productivityPercentage: number;
}

const ProductivityLineChart = ({ data }: { data: Point[] }) => (
  <ResponsiveContainer width="100%" height={260}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
      <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} />
      <YAxis stroke="#94A3B8" fontSize={12} />
      <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
      <Line type="monotone" dataKey="productivityPercentage" stroke="#2563EB" strokeWidth={2} dot={false} />
    </LineChart>
  </ResponsiveContainer>
);

export default ProductivityLineChart;

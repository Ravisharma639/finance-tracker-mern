import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const COLORS = ["#4f46e5", "#10b981", "#ef4444", "#f59e0b", "#06b6d4", "#8b5cf6"];

export function CategoryPie({ data }) {
  // data = [{ name: 'Food', value: 123 }, ...]
  if (!data || data.length === 0) return <div>No category data</div>;
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie dataKey="value" data={data} cx="50%" cy="50%" outerRadius={70} label>
          {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TrendLine({ data }) {
  // data = [{ date: '2025-11-01', income: 100, expense: 50, balance: 50 }, ...]
  if (!data || data.length === 0) return <div>No trend data</div>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="income" stroke="#10B981" dot={false} />
        <Line type="monotone" dataKey="expense" stroke="#EF4444" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

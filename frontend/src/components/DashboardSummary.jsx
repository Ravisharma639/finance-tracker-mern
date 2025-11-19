import React from "react";

export default function DashboardSummary({ totals }) {
  // totals = { income: number, expense: number, balance: number }
  const { income = 0, expense = 0, balance = 0 } = totals || {};

  const Card = ({ title, value, subtitle, accent }) => (
    <div className="bg-white p-4 rounded-xl shadow flex flex-col">
      <div className="text-sm text-slate-500">{title}</div>
      <div className={`text-2xl font-bold ${accent}`}>{value}</div>
      {subtitle ? <div className="text-xs text-slate-400 mt-1">{subtitle}</div> : null}
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card title="Total Income" value={`₹ ${income}`} accent="text-green-600" subtitle="All time income" />
      <Card title="Total Expense" value={`₹ ${expense}`} accent="text-rose-600" subtitle="All time expense" />
      <Card title="Balance" value={`₹ ${balance}`} accent={balance >= 0 ? "text-indigo-600" : "text-rose-600"} subtitle="Income - Expense" />
    </div>
  );
}

import React, { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionsList from "../components/TransactionsList";
import DashboardSummary from "../components/DashboardSummary";
import { CategoryPie, TrendLine } from "../components/Charts";
import API from "../services/api";

export default function Home() {
  const [refetchKey, setRefetchKey] = useState(0);
  const [totals, setTotals] = useState({ income: 0, expense: 0, balance: 0 });
  const [categoryData, setCategoryData] = useState([]);
  const [trendData, setTrendData] = useState([]);

  function onAdded(){ setRefetchKey(k=>k+1) }

  async function loadSummary() {
    try {
      const res = await API.get("/transactions/summary"); // recommended endpoint
      // expected { income, expense, balance, categories: [{name, value}], trend: [{date, income, expense}] }
      const d = res.data || {};
      setTotals({ income: d.income || 0, expense: d.expense || 0, balance: (d.income || 0) - (d.expense || 0) });
      setCategoryData(d.categories || []);
      // convert trend if needed: ensure each has income/expense and date string
      setTrendData((d.trend || []).map(t => ({ ...t, date: t.date })));
    } catch (err) {
      // fallback: compute minimal totals by fetching basic transactions
      try {
        const r = await API.get("/transactions", { params: { limit: 1000 } }); // careful with large data
        const items = r.data.items || [];
        let income = 0, expense = 0;
        const byCat = {};
        const byDate = {};
        items.forEach(tx => {
          if (tx.type === "income") income += Number(tx.amount || 0);
          else expense += Number(tx.amount || 0);
          const cat = tx.category || "Other";
          byCat[cat] = (byCat[cat] || 0) + Number(tx.amount || 0);
          const d = (new Date(tx.date)).toISOString().slice(0,10);
          byDate[d] = byDate[d] || { income:0, expense:0 };
          if (tx.type === "income") byDate[d].income += Number(tx.amount||0);
          else byDate[d].expense += Number(tx.amount||0);
        });
        setTotals({ income, expense, balance: income - expense });
        setCategoryData(Object.entries(byCat).map(([name, value])=>({ name, value })));
        setTrendData(Object.entries(byDate).sort().map(([date, vals])=>({ date, ...vals })));
      } catch (e) {
        console.error(e);
      }
    }
  }

  useEffect(()=>{ loadSummary() }, [refetchKey]);

  return (
    <div>
      <div className="mb-6">
        <DashboardSummary totals={totals} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-3">Trends</h3>
          <TrendLine data={trendData} />
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-3">Category Breakdown</h3>
          <CategoryPie data={categoryData} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-3">Add transaction</h3>
          <TransactionForm onAdded={onAdded} />
        </div>

        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-3">Recent Transactions</h3>
          <TransactionsList refreshKey={refetchKey} />
        </div>
      </div>
    </div>
  );
}

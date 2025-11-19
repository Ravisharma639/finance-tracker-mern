import React, { useState, useEffect } from "react";
import API from "../services/api";

const DEFAULT_CATEGORIES = ["Food","Transport","Rent","Shopping","Salary","Entertainment","Other"];

export default function TransactionForm({ onAdded }) {
  const [form, setForm] = useState({ type: "expense", description: "", amount: "", category: "Other" });
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  // try to fetch categories from backend if available
  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/transactions/categories"); // optional endpoint
        if (res?.data?.categories) setCategories(res.data.categories);
      } catch (e) { /* ignore — use defaults */ }
    })();
  }, []);

  async function submit() {
    try {
      setLoading(true);
      await API.post("/transactions", { ...form, amount: Number(form.amount) });
      setForm({ type: "expense", description: "", amount: "", category: "Other" });
      onAdded && onAdded();
    } catch (err) {
      alert(err?.response?.data?.error || "Failed to add");
    } finally { setLoading(false) }
  }

  return (
    <div>
      <div className="space-y-3">
        <div className="flex gap-2">
          <select value={form.type} onChange={e=>setForm({...form, type:e.target.value})} className="p-2 border rounded w-1/3">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input value={form.amount} onChange={e=>setForm({...form, amount:e.target.value})} placeholder="Amount" className="p-2 border rounded flex-1" />
        </div>

        <input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" className="w-full p-2 border rounded" />

        <select value={form.category} onChange={e=>setForm({...form, category:e.target.value})} className="w-full p-2 border rounded">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <button onClick={submit} disabled={loading} className="w-full py-2 bg-indigo-600 text-white rounded">
          {loading ? "Adding..." : "Add Transaction"}
        </button>
      </div>
    </div>
  );
}

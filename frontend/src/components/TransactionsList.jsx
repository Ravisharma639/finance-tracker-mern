import React, { useEffect, useState } from "react";
import API from "../services/api";
import dayjs from "dayjs";

export default function TransactionsList({ refreshKey }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ type: "", minAmount: "", maxAmount: "", startDate: "", endDate: "", category: "", sortBy: "date", sortDir: "desc" });
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  async function fetchData() {
    try {
      setLoading(true);
      const params = { page, limit: 10, ...filters };
      Object.keys(params).forEach(k => (params[k] === "" || params[k] == null) && delete params[k]);
      const res = await API.get("/transactions", { params });
      setItems(res.data.items || []);
      setTotalPages(res.data.pages || 1);
      // try to grab categories
      if (res.data.allCategories) setCategories(res.data.allCategories);
    } catch (err) {
      console.error(err);
      alert("Failed to load transactions");
    } finally { setLoading(false); }
  }

  useEffect(()=>{ fetchData() }, [page, refreshKey]);

  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <select value={filters.type} onChange={e=>setFilters({...filters, type:e.target.value})} className="p-2 border rounded">
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select value={filters.category} onChange={e=>setFilters({...filters, category:e.target.value})} className="p-2 border rounded">
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <div className="flex gap-2">
          <input placeholder="Min" type="number" value={filters.minAmount} onChange={e=>setFilters({...filters, minAmount:e.target.value})} className="p-2 border rounded" />
          <input placeholder="Max" type="number" value={filters.maxAmount} onChange={e=>setFilters({...filters, maxAmount:e.target.value})} className="p-2 border rounded" />
        </div>

        <div className="flex gap-2">
          <input type="date" value={filters.startDate} onChange={e=>setFilters({...filters, startDate:e.target.value})} className="p-2 border rounded" />
          <input type="date" value={filters.endDate} onChange={e=>setFilters({...filters, endDate:e.target.value})} className="p-2 border rounded" />
        </div>

        <select value={filters.sortBy} onChange={e=>setFilters({...filters, sortBy:e.target.value})} className="p-2 border rounded">
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="type">Type</option>
        </select>

        <select value={filters.sortDir} onChange={e=>setFilters({...filters, sortDir:e.target.value})} className="p-2 border rounded">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>

        <div className="col-span-2 flex gap-2">
          <button onClick={()=>{ setPage(1); fetchData(); }} className="ml-auto bg-gray-800 text-white px-3 py-1 rounded">Apply</button>
        </div>
      </div>

      {loading ? <div className="text-center">Loading...</div> : (
        <div className="space-y-3">
          {items.map(tx => (
            <div key={tx._id} className="p-3 border rounded flex justify-between items-center">
              <div>
                <div className="font-semibold">{tx.type.toUpperCase()} • {tx.description || "—"}</div>
                <div className="text-sm text-slate-500">{dayjs(tx.date).format("YYYY-MM-DD")} • {tx.category || '—'}</div>
              </div>
              <div className="text-right">
                <div className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-rose-600'}`}>{tx.amount}</div>
                <div className="mt-2">
                  <button onClick={async ()=>{ if(!confirm('Delete?')) return; await API.delete(`/transactions/${tx._id}`); fetchData(); }} className="text-sm text-rose-600">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center items-center gap-3 mt-4">
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
        <div>Page {page} / {totalPages}</div>
        <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

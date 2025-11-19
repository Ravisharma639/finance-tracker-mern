import React, { useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

export default function SignIn() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function login() {
    try {
      setLoading(true);
      const res = await API.post("/auth/signin", form);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (err) {
      alert(err?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[72vh] flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
          <h2 className="text-3xl font-extrabold text-white text-center mb-4">Welcome Back</h2>

          <div className="space-y-3">
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition"
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full p-3 rounded-lg bg-white/10 text-white placeholder-white/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition"
            />
          </div>

          <button
            onClick={login}
            disabled={loading}
            className="w-full mt-5 py-3 bg-white/80 text-indigo-700 font-bold rounded-xl hover:scale-[1.01] transition"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <div className="flex justify-between text-white/80 mt-4 text-sm">
            <Link to="/forgot" className="hover:text-white">Forgot?</Link>
            <Link to="/signup" className="hover:text-white">Create account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

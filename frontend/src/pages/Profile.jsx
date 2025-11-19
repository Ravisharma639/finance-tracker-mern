import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    API.get("/user/me").then(r => {
      setUser(r.data.user);
      setUsername(r.data.user.username);
      setEmail(r.data.user.email);
    }).catch(()=>{ /* ignore */ })
  }, []);

  async function save() {
    try { const res = await API.put("/user/me", { username, email }); setUser(res.data.user); alert("Profile updated"); }
    catch (err) { alert(err?.response?.data?.error || "Failed") }
  }

  async function change() {
    try { await API.post("/auth/change-password", { currentPassword, newPassword }); alert("Password changed"); }
    catch (err) { alert(err?.response?.data?.error || "Failed") }
  }

  function logout() { localStorage.removeItem("token"); window.location.href = "/signin"; }

  if (!user) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4">Profile</h3>
        <div className="mb-3">
          <label className="block text-sm text-slate-600">Username</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full p-2 border rounded mt-1" />
        </div>
        <div className="mb-3">
          <label className="block text-sm text-slate-600">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded mt-1" />
        </div>
        <button onClick={save} className="mt-3 bg-indigo-600 text-white py-2 px-4 rounded">Save</button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4">Change password</h3>
        <input type="password" placeholder="Current password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input type="password" placeholder="New password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <button onClick={change} className="bg-rose-600 text-white py-2 px-4 rounded">Change password</button>

        <div className="mt-6">
          <button onClick={logout} className="text-sm text-slate-600 hover:underline">Logout</button>
        </div>
      </div>
    </div>
  );
}

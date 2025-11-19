import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import ForgotPassword from './pages/ForgotPassword'
import Home from './pages/Home'
import Profile from './pages/Profile'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <nav className="bg-white/90 backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-lg text-slate-800">FinanceTracker</Link>
          <div className="flex items-center gap-4">
            <Link to="/signin" className="text-sm text-slate-700 hover:underline">Sign in</Link>
            <Link to="/signup" className="text-sm text-slate-700 hover:underline">Sign up</Link>
          </div>
        </div>
      </nav>

      <main className="p-6 max-w-6xl mx-auto">
        <Routes>
          <Route path="/signup" element={<SignUp/>} />
          <Route path="/signin" element={<SignIn/>} />
          <Route path="/forgot" element={<ForgotPassword/>} />

          <Route path="/" element={<PrivateRoute><Home/></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile/></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  );
}

import React, { useState } from "react";
import { sendOtp, signup } from "../services/api";  // ⭐ use correct imports
import { Link } from "react-router-dom";

export default function SignUp() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    otp: "",
  });

  // STEP 1 → Send OTP
  async function handleSendOtp() {
    if (!form.email) {
      alert("Please enter email");
      return;
    }

    try {
      setLoading(true);
      await sendOtp({ email: form.email }); // ⭐ backend correct route
      setStep(2);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  // STEP 2 → Verify OTP & Register User
  async function handleVerify() {
    if (!form.otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await signup({
        name: form.username,
        email: form.email,
        password: form.password,
        otp: form.otp,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (err) {
      alert(err?.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[72vh] flex items-center justify-center">
      <div className="w-full max-w-lg p-8 rounded-2xl shadow-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
          <h2 className="text-2xl font-extrabold text-white text-center mb-4">
            Create your account
          </h2>

          {step === 1 ? (
            <>
              <input
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="Username"
                className="w-full p-3 rounded-lg bg-white/10 text-white mb-3 border border-white/20"
              />

              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="w-full p-3 rounded-lg bg-white/10 text-white mb-3 border border-white/20"
              />

              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Password"
                className="w-full p-3 rounded-lg bg-white/10 text-white mb-3 border border-white/20"
              />

              <button
                onClick={handleSendOtp}
                disabled={loading}
                className="w-full py-3 bg-white/80 text-indigo-700 font-bold rounded-xl"
              >
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </>
          ) : (
            <>
              <input
                value={form.otp}
                onChange={(e) => setForm({ ...form, otp: e.target.value })}
                placeholder="OTP"
                className="w-full p-3 rounded-lg bg-white/10 text-white mb-3 border border-white/20"
              />

              <button
                onClick={handleVerify}
                disabled={loading}
                className="w-full py-3 bg-white/80 text-indigo-700 font-bold rounded-xl"
              >
                {loading ? "Verifying..." : "Verify & Create"}
              </button>
            </>
          )}

          <div className="text-center mt-4 text-white/80">
            Already have an account?{" "}
            <Link to="/signin" className="font-semibold hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

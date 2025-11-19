import { useState } from "react";
import { resetPassword } from "../services/api";
import { useSearchParams } from "react-router-dom";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const email = params.get("email");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    try {
      await resetPassword({ email, otp, newPassword });
      alert("Password reset successful!");
      window.location.href = "/signin";
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 bg-white rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Reset Password</h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3 rounded"
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}


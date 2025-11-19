import { useState } from "react";
import { sendResetOtp } from "../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    try {
      await sendResetOtp({ email });
      alert("OTP sent to your email");
      setSent(true);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 bg-white rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Reset Password</h2>

        {!sent ? (
          <>
            <input
              className="border p-2 w-full mb-3 rounded"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleSend}
              className="w-full bg-blue-600 text-white p-2 rounded"
            >
              Send OTP
            </button>
          </>
        ) : (
          <a
            href={`/reset-password?email=${email}`}
            className="block text-center mt-4 text-blue-600 underline"
          >
            Enter OTP & New Password
          </a>
        )}
      </div>
    </div>
  );
}

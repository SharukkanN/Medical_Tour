import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!isChecked) {
      setError("You must agree to the Privacy & Policy!");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:4000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_username: username,
          user_email: email,
          user_password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to create account");
        return;
      }

      console.log("User created:", data);
      navigate("/signin");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 px-4 min-h-screen bg-gray-50 bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26]">
      <ScrollToTop />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] p-4">
        <form
          className="flex flex-col gap-4 p-8 w-full max-w-md bg-white rounded-2xl shadow-2xl"
          onSubmit={onSubmitHandler}
        >
          <h1 className="text-3xl font-bold text-[#002c48] mb-2 text-center">
            Create Account
          </h1>
          <p className="text-gray-600 text-center mb-4">
            Please create an account to book an appointment
          </p>

          <div>
            <label className="text-gray-700 font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              className="mt-1 w-full border border-gray-300 rounded-lg p-2 text-black focus:ring-2 focus:ring-[#01a59f] focus:border-[#01a59f] outline-none transition"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="mt-1 w-full border border-gray-300 rounded-lg p-2 text-black focus:ring-2 focus:ring-[#01a59f] focus:border-[#01a59f] outline-none transition"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="mt-1 w-full border border-gray-300 rounded-lg p-2 text-black focus:ring-2 focus:ring-[#01a59f] focus:border-[#01a59f] outline-none transition"
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              required
              className="mt-1 w-full border border-gray-300 rounded-lg p-2 text-black focus:ring-2 focus:ring-[#01a59f] focus:border-[#01a59f] outline-none transition"
            />
          </div>

          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mr-2"
            />
            <label className="text-gray-700 text-sm cursor-pointer">
              I agree to the{" "}
              <span
                className="text-[#dc5d26] underline cursor-pointer"
                onClick={() => setShowPolicy(true)}
              >
                Privacy & Policy
              </span>
            </label>
          </div>

          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full py-2 bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white font-semibold rounded-full hover:opacity-90 transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-gray-600 text-sm mt-2 text-center">
            Already have an account?{" "}
            <span
              className="text-[#01a59f] underline cursor-pointer"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </span>
          </p>
        </form>
      </div>

      {/* Privacy & Policy Modal */}
      {showPolicy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl max-w-md mx-4 shadow-lg relative">
            <h2 className="text-2xl font-bold mb-4 text-[#dc5d26]">
              Privacy & Policy
            </h2>
            <p className="text-gray-700 text-sm">
              Your privacy and security are our top priorities. All personal and
              medical information is encrypted and kept confidential. We ensure
              safe and secure consultations, protecting your data at every step.
            </p>
            <button
              onClick={() => setShowPolicy(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUp;

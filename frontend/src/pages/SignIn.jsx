import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

const SignIn = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // --- Admin Login ---
      if (username === "admin_medical" && password === "admin@123") {
        navigate("/admin/appointments");
        return;
      }

      // --- Doctor Login ---
      const doctorResponse = await fetch(
        "http://localhost:4000/api/doctor/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            doctor_username: username,
            doctor_password: password,
          }),
        }
      );

      if (doctorResponse.ok) {
        const doctorData = await doctorResponse.json();

        localStorage.setItem("doctor", JSON.stringify(doctorData.doctor));
        localStorage.setItem("token", doctorData.token);

        window.dispatchEvent(new Event("storage"));

        navigate(
          `/doctor-panel/${doctorData.doctor.doctor_id}/profile`
        );
        return;
      }

      // --- Normal User Login ---
      const userResponse = await fetch(
        "http://localhost:4000/api/auth/signin",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_username: username,
            user_password: password,
          }),
        }
      );

      const userData = await userResponse.json();

      if (!userResponse.ok) {
        setError(userData.message || "Invalid credentials");
        setLoading(false);
        return;
      }

      localStorage.setItem("user", JSON.stringify(userData.user));
      localStorage.setItem("token", userData.token);

      window.dispatchEvent(new Event("storage"));

      navigate(`/my-profile/${userData.user.user_id}`);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-40 px-4 min-h-screen bg-gray-50 bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26]">
      <ScrollToTop />
      <div className="max-w-md mx-auto">
        {/* Gradient Form Card */}
        <form
          className="flex flex-col gap-4 p-8  rounded-2xl shadow-2xl text-white"
          onSubmit={onSubmitHandler}
        >
          <h1 className="text-3xl font-bold text-center mb-2">Sign In</h1>
          <p className="text-white/90 text-center mb-4">
            Please enter your username and password
          </p>

          <div>
            <label className="font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              className="mt-1 w-full rounded-lg p-2 border border-white/30 bg-white/10 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition"
            />
          </div>

          <div>
            <label className="font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="mt-1 w-full rounded-lg p-2 border border-white/30 bg-white/10 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition"
            />
          </div>

          {error && <p className="text-red-400 text-sm mt-1">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full py-2 bg-white text-[#dc5d26] font-semibold rounded-full hover:opacity-90 transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <p className="text-white/90 text-sm mt-2 text-center">
            Don't have an account?{" "}
            <span
              className="underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;

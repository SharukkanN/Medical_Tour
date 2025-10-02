import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { packageInfo, fixedPackages = [] } = location.state || {};

  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [passport, setPassport] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Get logged-in user from localStorage
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedUser) {
      alert("⚠️ You must login first!");
      navigate("/signin");
      return;
    }
    setUser(loggedUser);
    setFullName(loggedUser.name || "");
    setEmail(loggedUser.email || "");
    setMobile(loggedUser.mobile || "");
    setCountry(loggedUser.country || "");
    setPassport(loggedUser.passport || "");
  }, [navigate]);

  if (!packageInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        No booking data found.
      </div>
    );
  }

  // Calculate total price
  const basePrice = parseFloat(packageInfo.package_price) || 0;
  const optionalPrice = fixedPackages.reduce(
    (sum, item) => sum + (parseFloat(item.f_price) || 0),
    0
  );
  const totalPrice = basePrice + optionalPrice;

  const optionalTests = fixedPackages.map((item) => item.f_name).join(", ");

  const handleBookingSubmit = async () => {
    if (!fullName || !country || !email || !mobile || !passport) {
      alert("Please fill in all fields.");
      return;
    }

    const bookingData = {
      user_id: user.user_id, // ✅ Important! Send user_id
      user_name: fullName,
      user_email: email,
      user_mobile: mobile,
      user_country: country,
      user_passport: passport,
      package_title: packageInfo.package_title,
      f_name: optionalTests,
      booking_fees: totalPrice,
      booking_status: "Pending",
    };

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:4000/api/bookings/create",
        bookingData
      );
      alert(
        "✅ Booking confirmed! Booking ID: " + res.data.booking.booking_id
      );
      navigate("/packages");
    } catch (error) {
      console.error(error);
      alert("❌ Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-6 text-white flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-center drop-shadow-lg">
          Booking Summary
        </h2>

        {/* Order Summary */}
        <div className="bg-white/10 p-4 rounded-lg border border-white/20">
          <h3 className="text-xl font-semibold mb-2">Package:</h3>
          <div className="flex justify-between mb-2">
            <span>{packageInfo.package_title}</span>
            <span>Rs. {basePrice.toLocaleString()}</span>
          </div>

          {fixedPackages.length > 0 && (
            <>
              <h3 className="text-xl font-semibold mt-4 mb-2">
                Optional Tests:
              </h3>
              <ul className="space-y-1">
                {fixedPackages.map((item) => (
                  <li key={item.f_id} className="flex justify-between">
                    <span>{item.f_name}</span>
                    <span>
                      Rs. {(parseFloat(item.f_price) || 0).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="flex justify-between font-bold mt-4 text-lg border-t border-white/20 pt-2">
            <span>Total:</span>
            <span>Rs. {totalPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* User Info Form */}
        <div className="bg-white/10 p-4 rounded-lg border border-white/20 flex flex-col gap-4">
          <h3 className="text-xl font-semibold mb-2">Your Information:</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="p-2 rounded-md bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none"
          />
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="p-2 rounded-md bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 rounded-md bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="p-2 rounded-md bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none"
          />
          <input
            type="text"
            placeholder="Passport Number"
            value={passport}
            onChange={(e) => setPassport(e.target.value)}
            className="p-2 rounded-md bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none"
          />

          <button
            onClick={handleBookingSubmit}
            disabled={loading}
            className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white font-medium hover:opacity-90 transition"
          >
            {loading ? "Booking..." : "Book Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

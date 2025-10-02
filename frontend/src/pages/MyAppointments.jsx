import React, { useEffect, useState } from "react";
import axios from "axios";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const loggedUser = JSON.parse(localStorage.getItem("user"));
        if (!loggedUser) return alert("⚠️ Please login first");

        const res = await axios.get(
          `http://localhost:4000/api/bookings/user/${loggedUser.user_id}`
        );
        setAppointments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  // Render status
  const getStatusBadge = (status) => {
    const base = "px-4 py-2 text-sm font-medium rounded-full text-center w-full sm:w-auto shadow";
    switch (status) {
      case "Pending":
        return <span className={`${base} bg-yellow-100 text-yellow-800`}>⏳ Pending</span>;
      case "Processing":
        return <span className={`${base} bg-blue-100 text-blue-800`}>🔄 Processing</span>;
      case "Confirmed":
        return <span className={`${base} bg-purple-100 text-purple-800`}>✅ Confirmed</span>;
      case "Link":
        return <span className={`${base} bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white`}>🚀 Link</span>;
      default:
        return <span className={`${base} bg-gray-100 text-gray-700`}>ℹ️ {status}</span>;
    }
  };

  if (loading) return <p className="text-center py-10 text-gray-600">⏳ Loading...</p>;
  if (!appointments.length) return <p className="text-center py-10 text-gray-500">You have no booked appointments yet.</p>;

  return (
    <div className="bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] min-h-screen pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white drop-shadow mb-8 text-center">My Appointments</h2>

        <div className="space-y-6">
          {appointments.map((item) => (
            <div
              key={item.booking_id}
              className="p-6 rounded-2xl shadow-xl bg-white/80 backdrop-blur-md border border-white/40 hover:shadow-2xl transition grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="space-y-2">
                <p className="text-xl font-semibold text-[#002c48]">📦 Package: {item.package_title}</p>
                <p className="text-gray-700">🧾 Tests/Extras: {item.f_name || "N/A"}</p>
                <p className="text-[#dc5d26] font-semibold">💰 Total Price: Rs. {item.booking_fees}</p>
              </div>

              <div className="flex items-center justify-start sm:justify-end">
                {getStatusBadge(item.booking_status)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyAppointments;

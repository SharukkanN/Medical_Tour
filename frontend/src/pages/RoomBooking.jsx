import React, { useState } from "react";
import Topbar from "../components/TopBar";

const sampleRooms = [
  { id: 1, type: "Deluxe Room", capacity: 2, price: 10000 },
  { id: 2, type: "General Ward", capacity: 6, price: 3000 },
];

const RoomBooking = () => {
  const [activeFilter, setActiveFilter] = useState("");
  const filterCategories = ["Deluxe Room", "General Ward"];

  const filtered = activeFilter
    ? sampleRooms.filter((r) => r.type === activeFilter)
    : sampleRooms;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] pt-24 pb-12 px-4 sm:px-6">
      <Topbar />

      <div className="max-w-7xl mx-auto flex gap-6">
        {/* Sidebar Filter */}
        <div className="w-64 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md h-fit">
          <h3 className="text-lg font-bold text-white mb-4">Filter by Room Type</h3>
          <div className="flex flex-col gap-3">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                  activeFilter === cat
                    ? "bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white"
                    : "bg-white/10 text-white border border-white/30 hover:bg-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => setActiveFilter("")}
              className="px-4 py-2 rounded-md border border-red-500 bg-red-100 text-red-700 font-medium hover:bg-red-500 hover:text-white transition"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-6 text-white drop-shadow-lg">
            Room Booking
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((room) => (
              <div
                key={room.id}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 shadow-xl"
              >
                <h3 className="text-xl font-semibold text-white">{room.type}</h3>
                <p className="text-white">Capacity: {room.capacity} people</p>
                <p className="text-white font-bold">💰 Rs. {room.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomBooking;

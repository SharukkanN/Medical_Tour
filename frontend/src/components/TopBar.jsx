import React from "react";
import { Link, useLocation } from "react-router-dom";

const Topbar = () => {
  const { pathname } = useLocation();

  const navItems = [
    { name: "Packages", path: "/packages" },
   // { name: "Channeling", path: "/channeling" },
    { name: "Room Booking", path: "/room-booking" },
  ];

  return (
    <header className="w-full mb-10">
      <nav
        className="
          max-w-7xl mx-auto flex gap-6 relative 
          ml-[40px] sm:ml-[100px] md:ml-[200px] lg:ml-[400px] xl:ml-[600px] 
          p-4 rounded-2xl
        "
      >
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-all duration-300
                ${
                  isActive
                    ? "bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white shadow-lg"
                    : "bg-white/10 text-white border border-white/30 hover:bg-white/20"
                }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Topbar;

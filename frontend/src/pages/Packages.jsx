import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../components/TopBar";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [activeFilter, setActiveFilter] = useState("");
  const navigate = useNavigate();

  const genderCategories = ["Male", "Female"];

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/packages");
        const data = await res.json();
        setPackages(data);

        // Apply filter if any
        if (activeFilter) {
          setFilteredPackages(
            data.filter((pkg) => pkg.package_gender === activeFilter)
          );
        } else {
          setFilteredPackages(data);
        }
      } catch (err) {
        console.error("Error fetching packages:", err);
      }
    };
    fetchPackages();
  }, [activeFilter]);

  const applyFilter = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] pt-24 pb-12 px-4 sm:px-6">
      <Topbar />

      <div className="max-w-7xl mx-auto flex gap-6">
        {/* Sidebar Filters */}
        <div className="w-64 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md h-fit">
          <h3 className="text-lg font-bold text-white mb-4">Filter by Gender</h3>
          <div className="flex flex-col gap-3">
            {genderCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => applyFilter(cat)}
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
              onClick={() => applyFilter("")}
              className="px-4 py-2 rounded-md border border-red-500 bg-red-100 text-red-700 font-medium hover:bg-red-500 hover:text-white transition"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-6 text-white drop-shadow-lg">
            Browse Health Packages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.length === 0 && (
              <p className="col-span-full text-white/80 text-center text-lg mt-10">
                No packages found in this category.
              </p>
            )}

            {filteredPackages.map((pkg) => (
              <div
                key={pkg.package_id}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/10 backdrop-blur-sm border border-white/30 flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {pkg.package_title}
                  </h3>
                  <p className="text-white font-medium mb-3">
                    {pkg.package_gender} | Age: {pkg.package_age}
                  </p>

                  <div className="flex-1 overflow-auto max-h-48 mb-3 px-2">
                    <ul className="list-disc list-inside text-white text-sm">
                      {pkg.package_includes.split(",").map((item, idx) => (
                        <li key={idx}>{item.trim()}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-white/90 text-lg font-bold mb-3">
                    💰 Rs. {pkg.package_price}
                  </p>

                  <button
                    onClick={() => navigate(`/package/${pkg.package_id}`)}
                    className="mt-auto px-5 py-2 rounded-full bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white font-medium hover:opacity-90 transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Packages;

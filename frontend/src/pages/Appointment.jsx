import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

const PackageDetails = () => {
  const { packageId } = useParams();
  const [pkgInfo, setPkgInfo] = useState(null);
  const [fixedPackages, setFixedPackages] = useState([]);
  const [selectedFixed, setSelectedFixed] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();

  // Fetch main package
  const fetchPackageInfo = async () => {
    try {
      const res = await fetch(`http://localhost:4000/api/packages/${packageId}`);
      const data = await res.json();
      setPkgInfo(data);
      setTotalPrice(parseFloat(data.package_price)); // initialize total price with main package price
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch fixed packages
  const fetchFixedPackages = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/fixed-packages");
      const data = await res.json();
      setFixedPackages(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPackageInfo();
    fetchFixedPackages();
  }, [packageId]);

  // Handle checkbox selection for optional tests
  const handleSelectFixed = (item) => {
    const exists = selectedFixed.find((i) => i.f_id === item.f_id);
    const updated = exists
      ? selectedFixed.filter((i) => i.f_id !== item.f_id)
      : [...selectedFixed, item];

    setSelectedFixed(updated);

    // Total = main package price + selected fixed packages
    const fixedTotal = updated.reduce((acc, curr) => acc + parseFloat(curr.f_price), 0);
    setTotalPrice(parseFloat(pkgInfo.package_price) + fixedTotal);
  };

  const handleBookNow = () => {
    navigate("/booking", {
      state: {
        packageInfo: pkgInfo,
        fixedPackages: selectedFixed,
        totalPrice,
      },
    });
  };

  if (!pkgInfo)
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-lg">
        Loading package details...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] pt-24 pb-12 px-4 sm:px-6">
      <ScrollToTop />
      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-6 text-white flex flex-col gap-6">
        
        {/* Package Info */}
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-2 drop-shadow-lg">{pkgInfo.package_title}</h2>
          <p className="text-white font-medium mb-2">
            {pkgInfo.package_gender} | Age: {pkgInfo.package_age}
          </p>
          <p className="text-white/90 font-semibold text-lg">
            💰 Price: Rs. {pkgInfo.package_price}
          </p>
        </div>

        {/* Package Includes */}
        <div className="overflow-auto max-h-64 border-t border-b border-white/20 py-4 px-4 rounded-lg bg-white/5">
          <h3 className="text-xl font-semibold text-white mb-3 text-center">Package Includes:</h3>
          <ul className="list-disc list-inside text-white/80 text-sm grid grid-cols-2 md:grid-cols-3 gap-2">
            {pkgInfo.package_includes.split(",").map((item, idx) => (
              <li key={idx}>{item.trim()}</li>
            ))}
          </ul>
        </div>

        {/* Optional Tests / Fixed Packages */}
        <div className="overflow-auto max-h-64 border-t border-b border-white/20 py-4 px-4 rounded-lg bg-white/5">
          <h3 className="text-xl font-semibold text-white mb-3 text-center">Beyond Borders (Optional Tests)</h3>
          <ul className="space-y-2">
            {fixedPackages.map((item) => (
              <li
                key={item.f_id}
                className="flex justify-between items-center bg-white/10 rounded-lg p-3 hover:bg-white/20 transition"
              >
                <label className="flex items-center gap-3 cursor-pointer w-full">
                  <input
                    type="checkbox"
                    className="accent-[#01a59f] w-5 h-5"
                    checked={selectedFixed.some((i) => i.f_id === item.f_id)}
                    onChange={() => handleSelectFixed(item)}
                  />
                  <span className="flex-1">{item.f_name}</span>
                  <span className="font-semibold">Rs. {item.f_price}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Total Price */}
        <div className="text-center text-xl font-semibold mt-2">
          Total Booking Price: <span className="text-white">Rs. {totalPrice}</span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
          <button
            onClick={() => navigate("/packages")}
            className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition text-white font-medium"
          >
            Back to Packages
          </button>
          <button
            onClick={handleBookNow}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#dc5d26] to-[#01a59f] text-white font-medium hover:opacity-90 transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;

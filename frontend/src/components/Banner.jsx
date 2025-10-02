import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaPlane,
  FaTaxi,
  FaLanguage,
  FaHotel,
  FaUserNurse,
} from "react-icons/fa";

const services = [
  { title: "Visa & Travel Assistance", icon: <FaPlane className="text-green-500 w-10 h-10" /> },
  { title: "Airport Pickup", icon: <FaTaxi className="text-blue-500 w-10 h-10" /> },
  { title: "Translator Support", icon: <FaLanguage className="text-green-500 w-10 h-10" /> },
  { title: "Hotel/Hospital Accommodation", icon: <FaHotel className="text-blue-500 w-10 h-10" /> },
  { title: "Dedicated Patient Coordinators", icon: <FaUserNurse className="text-green-500 w-10 h-10" /> },
];

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl px-6 sm:px-10 md:px-14 lg:px-20 py-16 my-20 shadow-xl text-white overflow-hidden">
      
      {/* Title */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
        International Patient Services
      </h2>
      <p className="text-center text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12">
        Nawaloka Hospital offers a seamless experience for international patients with personalized support and world-class medical care.
      </p>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="font-semibold text-lg text-white text-center">{service.title}</h3>
          </motion.div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="mt-16">
        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8">
          Success Stories
        </h3>
        <p className="text-center text-white/80 mb-12 max-w-3xl mx-auto">
          Hear from our international patients who experienced world-class care at Nawaloka Hospital. Trusted by patients worldwide for quality treatment and comfort.
        </p>

        {/* Example Testimonials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-white/90 mb-4">
              “Nawaloka Hospital made my treatment seamless and comfortable. Highly recommended for international patients!” 
            </p>
            <h4 className="font-semibold text-white">– John Doe, UK</h4>
          </motion.div>
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-white/90 mb-4">
              “Excellent support from airport pickup to hospital care. The team is amazing!” 
            </p>
            <h4 className="font-semibold text-white">– Maria Silva, Brazil</h4>
          </motion.div>
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-white/90 mb-4">
              “I felt safe and cared for throughout my treatment. Truly a world-class experience!” 
            </p>
            <h4 className="font-semibold text-white">– Ahmed Khan, UAE</h4>
          </motion.div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-12">
        <motion.button
          onClick={() => navigate("/contact")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-blue-600 font-semibold px-10 py-3 rounded-full shadow-lg hover:shadow-xl transition"
        >
          Get Started
        </motion.button>
      </div>
    </div>
  );
};

export default Banner;

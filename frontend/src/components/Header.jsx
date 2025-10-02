import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaAward,
  FaUserMd,
  FaHeartbeat,
  FaMicroscope,
  FaBone,
  FaBaby,
  FaSpa,
  FaHospitalSymbol,
  FaPlane,
  FaTaxi,
  FaLanguage,
  FaHotel,
  FaUserNurse,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  // Header Counter
  const [count, setCount] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const end = 5000;
    const duration = 3000;
    const increment = 50;
    const stepTime = Math.floor(duration / (end / increment));
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setCount(current);
    }, stepTime);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Specialties & Reasons
  const reasons = [
    { icon: <FaHospitalSymbol className="w-12 h-12 text-blue-400" />, text: "Leading private hospital in Sri Lanka" },
    { icon: <FaAward className="w-12 h-12 text-green-400" />, text: "International accreditation & awards" },
    { icon: <FaUserMd className="w-12 h-12 text-blue-400" />, text: "Advanced technology & expert doctors" },
    { icon: <FaHeartbeat className="w-12 h-12 text-green-400" />, text: "Trusted by thousands of international patients" },
  ];

  const specialties = [
    { title: "Cardiac Care", icon: <FaHeartbeat className="w-14 h-14 text-green-400" />, desc: "World-class cardiac treatments for heart health." },
    { title: "Cancer Treatment", icon: <FaMicroscope className="w-14 h-14 text-blue-400" />, desc: "Comprehensive oncology services with modern equipment." },
    { title: "Kidney Transplants & Dialysis", icon: <FaHospitalSymbol className="w-14 h-14 text-green-400" />, desc: "Expert renal care with advanced technology." },
    { title: "Orthopedic & Joint Replacement", icon: <FaBone className="w-14 h-14 text-blue-400" />, desc: "Minimally invasive orthopedic surgeries for mobility." },
    { title: "Fertility & Maternity", icon: <FaBaby className="w-14 h-14 text-green-400" />, desc: "Compassionate fertility and maternity services." },
    { title: "Cosmetic & Wellness", icon: <FaSpa className="w-14 h-14 text-blue-400" />, desc: "Beauty, wellness, and rejuvenation treatments." },
  ];

  const services = [
    { title: "Visa & Travel Assistance", icon: <FaPlane className="text-green-400 w-10 h-10" /> },
    { title: "Airport Pickup", icon: <FaTaxi className="text-blue-400 w-10 h-10" /> },
    { title: "Translator Support", icon: <FaLanguage className="text-green-400 w-10 h-10" /> },
    { title: "Hotel/Hospital Accommodation", icon: <FaHotel className="text-blue-400 w-10 h-10" /> },
    { title: "Dedicated Patient Coordinators", icon: <FaUserNurse className="text-green-400 w-10 h-10" /> },
  ];

  const testimonials = [
    { text: "Nawaloka Hospital made my treatment seamless and comfortable. Highly recommended for international patients!", name: "John Doe, UK" },
    { text: "Excellent support from airport pickup to hospital care. The team is amazing!", name: "Maria Silva, Brazil" },
    { text: "I felt safe and cared for throughout my treatment. Truly a world-class experience!", name: "Ahmed Khan, UAE" },
  ];

  return (
    <div className="bg-blue-950 text-white font-sans">
      {/* Header */}
      <div className="relative overflow-hidden px-6 md:px-10 lg:px-20 py-24 flex flex-col md:flex-row items-center gap-10 shadow-inner shadow-blue-800">
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-300"
          style={{
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(34,197,94,0.15), transparent 80%)`,
          }}
        ></div>
        <div className="relative z-10 md:w-1/2 flex flex-col gap-5">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-green-400 via-white to-blue-400 bg-clip-text text-transparent">
              Nawaloka Medical Tourism in Sri Lanka
            </span>
          </h1>
          <p className="text-lg md:text-xl font-light mt-2 text-white/90">
            Experience **world-class healthcare** in paradise. Nawaloka Hospital combines expert doctors, advanced technology, and warm Sri Lankan hospitality to deliver trusted medical care for international patients.
          </p>
          <p className="text-xl md:text-2xl font-semibold mt-4 text-green-400">
            Trusted by <span className="text-white">{count.toLocaleString()}+</span> International Patients
          </p>
          <a
            href="/login"
            className="inline-block mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 transform-gpu"
          >
            Start Your Medical Journey
          </a>
        </div>
        <div className="relative z-10 md:w-1/2 flex justify-center items-center">
          <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-green-300/40 to-blue-300/40 blur-3xl opacity-60"></div>
        </div>
      </div>

      {/* --- */}

      {/* Why Choose Section */}
      <div className="py-20 px-4 md:px-10 bg-blue-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-green-400 mb-6">
            Why Choose Nawaloka Hospital
          </h2>
          <p className="text-center text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Sri Lanka’s leading private hospital providing world-class medical care for international patients.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {reasons.map((reason, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-8 rounded-2xl shadow-lg bg-blue-800 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:bg-gradient-to-br hover:from-blue-700 hover:to-green-700"
              >
                <div className="mb-4">{reason.icon}</div>
                <p className="font-semibold text-gray-100">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- */}

      {/* Specialties Section */}
      <div className="py-20 px-4 md:px-10 bg-blue-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-green-400 mb-6">
            Our Specialties
          </h2>
          <p className="text-center text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Explore the specialized treatments that Nawaloka Hospital provides for international patients.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {specialties.map((spec, idx) => (
              <div
                key={idx}
                className="bg-blue-800 rounded-3xl shadow-lg p-8 text-center hover:scale-105 transition-transform duration-500 hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-700 hover:to-green-700"
              >
                <div className="flex justify-center mb-4">{spec.icon}</div>
                <h3 className="font-bold text-2xl mb-2 text-white">{spec.title}</h3>
                <p className="text-gray-300">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- */}

      {/* International Patient Services & Testimonials */}
      <div className="relative bg-gradient-to-br from-green-500 to-blue-600 rounded-3xl px-6 sm:px-10 md:px-14 lg:px-20 py-16 my-20 shadow-xl text-white overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/40 -z-10"></div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
          International Patient Services
        </h2>
        <p className="text-center text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12">
          Nawaloka Hospital offers a seamless experience for international patients with personalized support and world-class medical care.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="font-semibold text-lg text-white text-center">{service.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8">
            Success Stories
          </h3>
          <p className="text-center text-white/80 mb-12 max-w-3xl mx-auto">
            Hear from our international patients who experienced world-class care at Nawaloka Hospital. Trusted by patients worldwide for quality treatment and comfort.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-white/90 mb-4">“{t.text}”</p>
                <h4 className="font-semibold text-white">– {t.name}</h4>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <motion.button
              onClick={() => navigate("/login")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 font-semibold px-10 py-3 rounded-full shadow-lg hover:shadow-xl transition-transform"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
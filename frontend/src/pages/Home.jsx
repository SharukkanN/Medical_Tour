import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
  FaBars,
} from "react-icons/fa";

// Import your images
import DoctorImage from "../assets/img1.jpg";
import HospitalImage from "../assets/img2.jpg";
import HeartImage from "../assets/img3.jpg";
import CancerImage from "../assets/img4.jpg";
import OrthopedicImage from "../assets/img5.jpg";
import ServicesImage from "../assets/img6.jpg";
import Cardiac from "../assets/cardiac.jpg";
import Cansor from "../assets/cansor.jpg";
import Fertility from "../assets/fertility.jpg";
import Kidney from "../assets/kidney.jpg";
import Orth from "../assets/orthopedic.jpg";
import Skin from "../assets/skin.jpg";
import ScrollToTop from "./ScrollToTop";

const Home = () => {
  const navigate = useNavigate();

  // Menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  // Multiple planes
  const airplanes = Array.from({ length: 50 });
  const planeColors = ["#ffffff", "#b3e5fc", "#e0e0e0", "#90caf9"];

  // Header Counter
  const [count, setCount] = useState(0);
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

  // Content Arrays
  const reasons = [
    { icon: <FaHospitalSymbol className="w-12 h-12 text-white" />, text: "Leading private hospital in Sri Lanka" },
    { icon: <FaAward className="w-12 h-12 text-white" />, text: "International accreditation & awards" },
    { icon: <FaUserMd className="w-12 h-12 text-white" />, text: "Advanced technology & expert doctors" },
    { icon: <FaHeartbeat className="w-12 h-12 text-white" />, text: "Trusted by thousands of international patients" },
  ];

  const specialties = [
    { title: "Cardiac Care", icon: <FaHeartbeat className="w-14 h-14 text-white" />, desc: "World-class cardiac treatments for heart health.", img: Cardiac },
    { title: "Cancer Treatment", icon: <FaMicroscope className="w-14 h-14 text-white" />, desc: "Comprehensive oncology services with modern equipment.", img: Cansor },
    { title: "Kidney Transplants & Dialysis", icon: <FaHospitalSymbol className="w-14 h-14 text-white" />, desc: "Expert renal care with advanced technology.", img: Kidney },
    { title: "Orthopedic & Joint Replacement", icon: <FaBone className="w-14 h-14 text-white" />, desc: "Minimally invasive orthopedic surgeries for mobility.", img: Orth },
    { title: "Fertility & Maternity", icon: <FaBaby className="w-14 h-14 text-white" />, desc: "Compassionate fertility and maternity services.", img: Fertility },
    { title: "Cosmetic & Wellness", icon: <FaSpa className="w-14 h-14 text-white" />, desc: "Beauty, wellness, and rejuvenation treatments.", img: Skin },
  ];

  const services = [
    { title: "Visa & Travel Assistance", icon: <FaPlane className="text-white w-10 h-10" /> },
    { title: "Airport Pickup", icon: <FaTaxi className="text-white w-10 h-10" /> },
    { title: "Translator Support", icon: <FaLanguage className="text-white w-10 h-10" /> },
    { title: "Hotel/Hospital Accommodation", icon: <FaHotel className="text-white w-10 h-10" /> },
    { title: "Dedicated Patient Coordinators", icon: <FaUserNurse className="text-white w-10 h-10" /> },
  ];

  const testimonials = [
    { text: "Nawaloka Hospital made my treatment seamless and comfortable. Highly recommended!", name: "John Doe, UK" },
    { text: "Excellent support from airport pickup to hospital care. The team is amazing!", name: "Maria Silva, Brazil" },
    { text: "I felt safe and cared for throughout my treatment. Truly a world-class experience!", name: "Ahmed Khan, UAE" },
  ];

  const headerImages = [DoctorImage, HospitalImage, HeartImage, CancerImage, OrthopedicImage, ServicesImage];

  const scrollVariants = {
    animate: {
      y: ["-100%", "0%"],
      transition: {
        y: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 30,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className="font-sans text-white relative bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] overflow-hidden">
      <ScrollToTop />

      {/* ✈️ Airplanes Background Animation */}
      {airplanes.map((_, i) => {
        const size = Math.random() * 25 + 20;
        const color = planeColors[Math.floor(Math.random() * planeColors.length)];
        const startY = Math.random() * 80 + 5;
        const duration = Math.random() * 18 + 15;
        const delay = i * 3;
        return (
          <motion.div
            key={i}
            className="absolute opacity-70"
            style={{
              top: `${startY}%`,
              left: "-120px",
              fontSize: `${size}px`,
              color: color,
              filter: "drop-shadow(0 0 6px rgba(255,255,255,0.8))",
            }}
            animate={{
              x: ["0vw", "110vw"],
              y: [0, Math.random() * 60 - 30, Math.random() * 40 - 20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay,
            }}
          >
            <FaPlane />
          </motion.div>
        );
      })}

      {/* LEFT TOP FLOATING MENU */}
      <div className="absolute top-20 left-20 z-50">
        <motion.button
        onClick={() => setMenuOpen(!menuOpen)}
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="p-4 bg-white text-[#dc5d26] rounded-full shadow-xl hover:shadow-2xl transition-all relative"
      >
        <FaBars className="w-6 h-6" />
        {/* Glow effect */}
        <span className="absolute -inset-2 rounded-full bg-[#dc5d26]/20 blur-xl animate-pulse"></span>
      </motion.button>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute left-0 mt-3 w-48 bg-white text-black rounded-xl shadow-xl overflow-hidden"
            >
              <button
                onClick={() => { setMenuOpen(false); navigate("/packages"); }}
                className="w-full px-4 py-3 hover:bg-green-100 text-left transition"
              >
                Packages
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false); // close the menu
                  window.open("https://nawaloka.com/channeling", "_blank"); // open in new tab
                  // or use window.location.href = "https://nawaloka.com/channeling"; to open in same tab
                }}
                className="w-full px-4 py-3 hover:bg-green-100 text-left transition"
              >
                Channeling
              </button>

              <button
                onClick={() => { setMenuOpen(false); navigate("/room-booking"); }}
                className="w-full px-4 py-3 hover:bg-green-100 text-left transition"
              >
                Room Booking
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HEADER */}
      <div className="relative px-6 md:px-10 lg:px-20 py-24 flex flex-col md:flex-row items-center gap-10 overflow-hidden z-10">
        {/* Left Text Section */}
        <div className="md:w-1/2 flex flex-col gap-6 z-20">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Nawaloka Medical Tourism in Sri Lanka
          </h1>
          <p className="text-lg md:text-xl font-light text-white/90">
            Experience world-class healthcare in paradise. Combining expert doctors, advanced technology, and Sri Lankan hospitality for international patients.
          </p>
          <a
            href="/packages"
            className="inline-block mt-6 bg-white text-[#dc5d26] font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            Start Your Medical Journey
          </a>
        </div>

        {/* Right Scrolling Image Section */}
        <div className="md:w-1/2 relative flex justify-center items-center h-[500px] my-10 md:my-0">
          <div className="w-full h-full relative overflow-hidden rounded-3xl shadow-2xl">
            <motion.div
              className="absolute inset-0 flex flex-col items-center"
              variants={scrollVariants}
              animate="animate"
            >
              {headerImages.concat(headerImages).map((image, idx) => (
                <img
                  key={idx}
                  src={image}
                  alt={`Medical tourism image ${idx + 1}`}
                  className="w-full h-[500px] object-cover p-2 rounded-[25px]"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

        {/* WHY CHOOSE US */}
      <div className="py-20 px-6 md:px-10 max-w-6xl mx-auto text-center z-10 relative">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-6">Why Choose Us</h2>
        <p className="text-white/90 text-lg mb-12 max-w-2xl mx-auto">
          Sri Lanka’s leading private hospital providing trusted healthcare to international patients.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-center p-8 rounded-2xl shadow-xl bg-white/10 backdrop-blur hover:scale-105 transition-all"
              whileHover={{ y: -6 }}
            >
              <div className="mb-4">{reason.icon}</div>
              <p className="font-semibold">{reason.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SPECIALTIES */}
      <div className="py-20 px-6 md:px-10 max-w-6xl mx-auto z-10 relative">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-6">Our Specialties</h2>
        <p className="text-center text-white/90 text-lg mb-12 max-w-2xl mx-auto">
          Explore the specialized treatments we provide for international patients.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specialties.map((spec, idx) => (
            <motion.div
              key={idx}
              className="rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl bg-white/10 backdrop-blur hover:scale-[1.02] transition-all"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-6">
                <div>
                  <img src={spec.img} alt={spec.title} className="w-20 h-20 rounded-full object-cover shadow-lg" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl mb-2">{spec.title}</h3>
                  <p className="text-white/90">{spec.desc}</p>
                </div>
              </div>
              <button
                onClick={() => navigate("/services")}
                className="bg-white text-[#01a59f] hover:text-[#dc5d26] font-semibold py-2 px-6 rounded-full transition-colors"
              >
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SERVICES + TESTIMONIALS */}
      <div className="relative py-20 px-6 md:px-10 z-10">
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${ServicesImage})` }}></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-6">International Services</h2>
          <p className="text-center text-white/80 text-lg mb-12 max-w-3xl mx-auto">
            A seamless experience for international patients with personalized support and world-class medical care.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-20">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="flex flex-col items-center p-6 rounded-2xl bg-white/10 backdrop-blur shadow-xl hover:scale-105 transition-all"
                whileHover={{ y: -6 }}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg">{service.title}</h3>
              </motion.div>
            ))}
          </div>

          <h3 className="text-3xl sm:text-4xl font-bold text-center mb-8">Success Stories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="rounded-2xl p-6 shadow-xl bg-white/10 backdrop-blur hover:scale-105 transition-all"
              >
                <p className="text-white/90 mb-4">“{t.text}”</p>
                <h4 className="font-semibold">– {t.name}</h4>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <motion.button
              onClick={() => navigate("/contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#dc5d26] font-semibold px-10 py-3 rounded-full shadow-lg"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </div>

      {/* Rest of the sections (WHY CHOOSE US, SPECIALTIES, SERVICES, TESTIMONIALS) */}
      {/* Keep your previous code as it is */}
    </div>
  );
};

export default Home;

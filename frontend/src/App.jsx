import React, { useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";

// User Pages
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import UserTypeSelection from "./pages/UserTypeSelection";
import QuestionsPage from "./pages/QuestionsPage";
import SignIn from "./pages/SignIn";
import Booking from "./pages/Booking";
import Services from "./pages/Services";
import Packages from "./pages/Packages"; // ✅ Use only one Packages import
import Channeling from "./pages/Channeling";
import RoomBooking from "./pages/RoomBooking";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDashboardHome from "./pages/admin/Dashboard";
import AdminAppointments from "./pages/admin/Appointments";
import AdminUsers from "./pages/admin/Users";
import AdminSettings from "./pages/admin/Settings";
import AdminDoctor from "./pages/admin/AdminDoctors";

// Doctor Pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";

// Icons
import { FaRobot, FaWhatsapp, FaTimes } from "react-icons/fa";

const App = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="bg-gradient-to-r from-[#01a59f] via-[#01a59f] to-[#01a59f] min-h-screen text-white relative">
      <Navbar />

      <Routes>
        {/* PUBLIC / USER ROUTES */}
        
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/channeling" element={<Channeling />} />
        <Route path="/room-booking" element={<RoomBooking />} />
        <Route path="/login" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-profile/:id" element={<MyProfile />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/package/:packageId" element={<Appointment />} />
        <Route path="/step1" element={<UserTypeSelection />} />
        <Route path="/patient/questions" element={<QuestionsPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/services" element={<Services />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="dashboard" element={<AdminDashboardHome />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="doctors" element={<AdminDoctor />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* DOCTOR ROUTES */}
        <Route path="/doctor-panel/:id" element={<DoctorDashboard />}>
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="appointments" element={<DoctorAppointments />} />
        </Route>
      </Routes>

      <Footer />

      {/* ✅ Floating Chatbot Button (Bottom Left) */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 left-6 bg-white text-[#01a59f] p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
      >
        <FaRobot size={28} />
      </button>

      {/* ✅ Chatbot Popup */}
      {isChatOpen && (
        <div className="fixed bottom-20 left-6 w-80 h-[500px] bg-white shadow-2xl rounded-xl overflow-hidden z-50">
          {/* Header */}
          <div className="flex justify-between items-center bg-[#01a59f] text-white px-3 py-2">
            <span className="font-semibold">Chatbot</span>
            <button onClick={() => setIsChatOpen(false)}>
              <FaTimes size={20} />
            </button>
          </div>

          {/* Chatbot iframe */}
          <iframe
            src="https://nhai.nhdevweb.com/"
            title="Chatbot"
            className="w-full h-full border-0"
          ></iframe>
        </div>
      )}

      {/* ✅ Floating WhatsApp Button (Bottom Right) */}
      <a
        href="https://wa.me/94743487689"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
};

export default App;

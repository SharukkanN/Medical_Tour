import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-gradient-to-r from-[#01a59f] via-[#01a59f] to-[#01a59f] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10">
        
        {/* Left Section */}
        <div>
          <h1
            className="text-3xl font-bold cursor-pointer mb-4"
            onClick={() => navigate('/')}
          >
            Medical Tourism
          </h1>
          <p className="text-sm leading-relaxed mb-4 text-white/90">
            MediPlus is committed to providing world-class healthcare with compassion. 
            Your health and well-being are our priority. We ensure top-quality service 
            at every step.
          </p>
          {/* Social Media Icons */}
          <div className="flex gap-3 mt-2">
            <a href="#" className="p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors">
              <FaFacebookF size={16} />
            </a>
            <a href="#" className="p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors">
              <FaInstagram size={16} />
            </a>
            <a href="#" className="p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors">
              <FaLinkedinIn size={16} />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <div className="text-center sm:text-left flex flex-col items-center sm:items-start">
          <h2 className="text-xl font-semibold mb-5">Company</h2>
          <ul className="space-y-2 text-sm">
            <li onClick={() => navigate('/')} className="cursor-pointer hover:text-yellow-200 transition">Home</li>
            <li onClick={() => navigate('/about')} className="cursor-pointer hover:text-yellow-200 transition">About Us</li>
            <li onClick={() => navigate('/contact')} className="cursor-pointer hover:text-yellow-200 transition">Contact Us</li>
            <li onClick={() => navigate('/privacy')} className="cursor-pointer hover:text-yellow-200 transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex flex-col">
          <h2 className="text-xl font-semibold mb-5">Get in Touch</h2>
          <ul className="space-y-2 text-sm text-white/90">
            <li className="hover:text-yellow-200 transition">📞 +94 123 456 789</li>
            <li className="hover:text-yellow-200 transition">📧 support@mediplus.com</li>
            <li className="hover:text-yellow-200 transition">🏥 123 Medi Street, Colombo</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/30 text-center py-4 text-sm text-white/80">
        © {new Date().getFullYear()} Medical Tourism. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

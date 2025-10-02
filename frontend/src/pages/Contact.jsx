import React, { useState, useEffect } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import ScrollToTop from "./ScrollToTop";

// Component for a single moving icon
const MovingIcon = ({ icon, style }) => (
  <div
    className="absolute floating-icon"
    style={style}
  >
    {icon}
  </div>
);

const Contact = () => {
  const [iconPositions, setIconPositions] = useState([]);

  useEffect(() => {
    const allIcons = [
      <FaFacebookF size={20} className="text-white/30 drop-shadow-lg" />,
      <FaInstagram size={20} className="text-white/30 drop-shadow-lg" />,
      <FaLinkedinIn size={20} className="text-white/30 drop-shadow-lg" />,
      <FaWhatsapp size={20} className="text-white/30 drop-shadow-lg" />,
    ];

    // Initialize positions
    const initialPositions = allIcons.map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));

    setIconPositions(initialPositions);

    const interval = setInterval(() => {
      setIconPositions(prev =>
        prev.map(() => ({
          x: Math.random() * 100,
          y: Math.random() * 100,
          duration: Math.random() * 20 + 10,
          delay: Math.random() * 5,
        }))
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] text-white min-h-screen pt-24 pb-12 font-sans relative overflow-hidden">
      <ScrollToTop />
      
      {/* Floating Icons Background */}
      {/* <div className="absolute inset-0 z-0">
        <style>
          {`
            @keyframes float {
              0% { transform: translate(0, 0); }
              50% { transform: translate(var(--x-offset), var(--y-offset)); }
              100% { transform: translate(0, 0); }
            }
            .floating-icon {
              animation-name: float;
              animation-timing-function: ease-in-out;
              animation-iteration-count: infinite;
            }
          `}
        </style>

        {iconPositions.map((pos, index) => (
          <MovingIcon
            key={index}
            icon={
              [<FaFacebookF size={20} className="text-white/30" />,
               <FaInstagram size={20} className="text-white/30" />,
               <FaLinkedinIn size={20} className="text-white/30" />,
               <FaWhatsapp size={20} className="text-white/30" />][index]
            }
            style={{
              left: `${pos.x}vw`,
              top: `${pos.y}vh`,
              animationDuration: `${pos.duration}s`,
              animationDelay: `${pos.delay}s`,
              "--x-offset": `${Math.random() * 50 - 25}px`,
              "--y-offset": `${Math.random() * 50 - 25}px`,
            }}
          />
        ))}
      </div> */}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-white/90 text-lg mb-4">
            Have questions or need assistance? Our team at MediPlus is here to help.
            Reach out via the form below or connect with us on social media.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-400 text-white rounded-full hover:opacity-90 transition">
              <FaFacebookF size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-pink-400 text-white rounded-full hover:opacity-90 transition">
              <FaInstagram size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 text-white rounded-full hover:opacity-90 transition">
              <FaLinkedinIn size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
              <h2 className="text-xl font-semibold mb-2">Phone</h2>
              <p>+94 123 456 789</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
              <h2 className="text-xl font-semibold mb-2">Email</h2>
              <p>support@mediplus.com</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
              <h2 className="text-xl font-semibold mb-2">Address</h2>
              <p>123 Medi Street, Colombo, Sri Lanka</p>
            </div>
          </div>

          {/* Contact Form / WhatsApp */}
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-xl space-y-4 text-center">
            <h2 className="text-2xl font-bold mb-4">Chat with us</h2>
            <p className="text-white/70 mb-6">Click the button below to start a direct conversation with our team on WhatsApp.</p>
            <a
              href="https://wa.me/94743487689"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#25D366] text-white px-6 py-3 rounded-full hover:bg-[#128C7E] transition-all w-full md:w-auto"
            >
              <FaWhatsapp size={20} className="mr-2" />
              Start WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

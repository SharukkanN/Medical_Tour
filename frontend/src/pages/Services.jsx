import React from "react";
import { FaUserMd, FaPlane, FaHotel, FaLanguage, FaHeadset, FaBriefcaseMedical } from "react-icons/fa";
import MediY from "../assets/mediY.jpeg";
import Cardiac from "../assets/cardiac.jpg";
import Cansor from "../assets/cansor.jpg";
import Fertility from "../assets/fertility.jpg";
import Kidney from "../assets/kidney1.jpg";
import Orth from "../assets/orthopedic.jpg";
import Skin from "../assets/skin.jpg";
import ScrollToTop from "./ScrollToTop";


const Services = () => {
  const services = [
    {
      title: "Medical Consultations",
      description: "Connect with certified doctors for virtual and in-person consultations to get expert advice on your health concerns.",
      icon: <FaUserMd className="w-12 h-12 text-white" />,
    },
    {
      title: "Treatment Packages",
      description: "Access curated medical packages for various treatments, including cardiac care, oncology, and orthopedic surgery.",
      icon: <FaBriefcaseMedical className="w-12 h-12 text-white" />,
    },
    {
      title: "Travel & Visa Assistance",
      description: "Our dedicated team will assist you with all travel logistics, from visa applications to flight bookings and airport transfers.",
      icon: <FaPlane className="w-12 h-12 text-white" />,
    },
    {
      title: "Accommodation Arrangements",
      description: "We help you find the best accommodation options, from partner hotels to extended-stay apartments, for a comfortable stay.",
      icon: <FaHotel className="w-12 h-12 text-white" />,
    },
    {
      title: "Language & Translation",
      description: "Get dedicated translators to ensure clear communication with doctors and hospital staff throughout your journey.",
      icon: <FaLanguage className="w-12 h-12 text-white" />,
    },
    {
      title: "24/7 Patient Support",
      description: "Our patient support team is available around the clock to assist you with any questions or needs during your stay.",
      icon: <FaHeadset className="w-12 h-12 text-white" />,
    },
  ]

  const specialties = [
      { title: "Cardiac Care", img: Cardiac, desc: "World-class treatments for heart health.", url: "https://www.nawaloka.com/heart-centre" },
      { title: "Cancer Treatment", img: Cansor, desc: "Comprehensive oncology services with modern equipment.", url: "https://www.nawaloka.com/cancer-blood-disease" },
      { title: "Fertility & Maternity", img: Fertility, desc: "Compassionate fertility and maternity services.", url: "https://www.nawaloka.com/fertility-care" },
      { title: "Kidney Transplants", img: Kidney, desc: "Expert renal care with advanced dialysis and transplant.", url: "https://www.nawaloka.com/dialysis" },
      { title: "Orthopedic Care", img: Orth, desc: "Minimally invasive surgeries for mobility and recovery.", url: "https://www.nawaloka.com/treatments/surgery" },
      { title: "Cosmetic & Skin Care", img: Skin, desc: "Rejuvenation, cosmetic treatments, and wellness programs.", url: "https://www.nawaloka.com/skin-care-cosmetic-centre" },
    ];

  return (
    <div className="bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] text-white min-h-screen pt-24 pb-12 font-sans">
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Services
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            We provide a comprehensive range of services to ensure your medical journey is seamless and stress-free. From initial consultation to post-treatment care, we’ve got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl backdrop-blur-sm hover:scale-105 transition-all duration-300"
            >
              <div className="mb-6">{service.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
              <p className="text-white/90 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
        <br></br>
        <br></br>
        <br></br>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-12">OUR SPECIALTIES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {specialties.map((spec, idx) => (
              <a
                key={idx}
                href={spec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer group"
              >
                <img
                  src={spec.img}
                  alt={spec.title}
                  className="w-full h-56 object-cover group-hover:opacity-90 transition-opacity"
                />
                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold mb-2">{spec.title}</h3>
                  <p className="text-white/80">{spec.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div> 

        {/* Call to Action Section */}
        <div className="text-center mt-20 p-8 rounded-2xl bg-white/10 backdrop-blur-sm shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to start your journey?</h2>
          <p className="text-white/90 mb-6">
            Contact us today to learn more about our services and how we can assist you.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 transform-gpu"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;

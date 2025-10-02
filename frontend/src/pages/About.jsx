import React from "react";
import Cardiac from "../assets/cardiac.jpg";
import Cansor from "../assets/cansor.jpg";
import Fertility from "../assets/fertility.jpg";
import Kidney from "../assets/kidney.jpg";
import Orth from "../assets/orthopedic.jpg";
import Skin from "../assets/skin.jpg";
import MediX from "../assets/mediX.jpeg";
import ScrollToTop from "./ScrollToTop";

const About = () => {
  const specialties = [
    { title: "Cardiac Care", img: Cardiac, desc: "World-class treatments for heart health.", url: "https://www.nawaloka.com/heart-centre" },
    { title: "Cancer Treatment", img: Cansor, desc: "Comprehensive oncology services with modern equipment.", url: "https://www.nawaloka.com/cancer-blood-disease" },
    { title: "Fertility & Maternity", img: Fertility, desc: "Compassionate fertility and maternity services.", url: "https://www.nawaloka.com/fertility-care" },
    { title: "Kidney Transplants", img: Kidney, desc: "Expert renal care with advanced dialysis and transplant.", url: "https://www.nawaloka.com/dialysis" },
    { title: "Orthopedic Care", img: Orth, desc: "Minimally invasive surgeries for mobility and recovery.", url: "https://www.nawaloka.com/treatments/surgery" },
    { title: "Cosmetic & Skin Care", img: Skin, desc: "Rejuvenation, cosmetic treatments, and wellness programs.", url: "https://www.nawaloka.com/skin-care-cosmetic-centre" },
  ];

  return (
    <div className="bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] text-white min-h-screen py-24 px-6">
      <ScrollToTop />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ABOUT US</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Your trusted partner in managing healthcare needs conveniently and efficiently.
          </p>
        </div>

        {/* About Section */}
        <div className="my-10 flex flex-col md:flex-row items-center gap-12">
          {/* Background Image Container with Overlay */}
          <div
            className="md:w-1/2 flex justify-center relative rounded-xl overflow-hidden shadow-lg h-[400px]"
            style={{
              backgroundImage:  `url(${MediX})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark overlay to make text more readable */}
            <div className="absolute inset-0 bg-black opacity-10"></div>
          </div>
          {/* Text Content */}
          <div className="flex flex-col justify-center gap-6 md:w-1/2 text-white/90">
            <p>
              Welcome to <span className="font-semibold text-white">Medical Tourism</span>, your trusted partner in managing your healthcare needs conveniently and efficiently. We understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.
            </p>
            <p>
              At MediPlus, we are more than just a booking platform. We are a dedicated team committed to revolutionizing healthcare access. Our platform is designed with you in mind, offering a seamless, secure, and user-friendly experience. We partner with a wide network of verified doctors and clinics, ensuring you have access to the best care right at your fingertips.
            </p>
            <p>
              MediPlus is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to deliver superior service.
            </p>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p>
              Our vision is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making access to care simple and efficient.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="text-center my-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-12">WHY CHOOSE US</h2>
          <div className="flex flex-col md:flex-row gap-8 mb-20">
            <div className="bg-white/10 border border-white/30 rounded-xl px-8 py-10 flex flex-col gap-4 text-center shadow-lg hover:bg-white hover:text-[#dc5d26] transition-all duration-300 cursor-pointer">
              <b className="text-lg">Efficiency</b>
              <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
            </div>
            <div className="bg-white/10 border border-white/30 rounded-xl px-8 py-10 flex flex-col gap-4 text-center shadow-lg hover:bg-white hover:text-[#dc5d26] transition-all duration-300 cursor-pointer">
              <b className="text-lg">Convenience</b>
              <p>Access to a network of trusted healthcare professionals in your area.</p>
            </div>
            <div className="bg-white/10 border border-white/30 rounded-xl px-8 py-10 flex flex-col gap-4 text-center shadow-lg hover:bg-white hover:text-[#dc5d26] transition-all duration-300 cursor-pointer">
              <b className="text-lg">Personalization</b>
              <p>Tailored recommendations and reminders to keep you on top of your health.</p>
            </div>
          </div>
        </div>

        {/* Specialties Section with Images */}
        {/* <div className="text-center mb-16">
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
        </div> */}
      </div>
    </div>
  );
};

export default About;

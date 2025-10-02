import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const API_BASE = "http://localhost:4000/api";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/services", label: "Our Services" },
    { path: "/packages", label: "Bookings" },
    { path: "/contact", label: "Contact" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load user
  useEffect(() => {
    const loadUser = async () => {
      const user = localStorage.getItem("user");
      const token = localStorage.getItem("token");

      if (user && token) {
        try {
          const res = await fetch(`${API_BASE}/auth/validate`, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
          });

          if (res.ok) {
            setLoggedInUser(JSON.parse(user));
          } else {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            setLoggedInUser(null);
          }
        } catch (err) {
          console.error("Token validation failed:", err);
          setLoggedInUser(null);
        }
      } else {
        setLoggedInUser(null);
      }
    };

    loadUser();
    window.addEventListener("storage", loadUser);
    return () => window.removeEventListener("storage", loadUser);
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setLoggedInUser(null);
    navigate("/");
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 text-white transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-r from-[#dc5d26] to-[#01a59f] shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 lg:px-12">
        {/* Logo */}
        <h1
          className="text-2xl lg:text-3xl font-extrabold cursor-pointer tracking-wide"
          onClick={() => navigate("/")}
        >
          Medical Tourism
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                `relative transition-colors duration-300 ${
                  isActive ? "text-yellow-200" : "hover:text-yellow-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4 relative">
          {loggedInUser ? (
            <div ref={dropdownRef} className="relative">
              {/* Profile Icon (Click to toggle dropdown) */}
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <img
                  className="w-9 h-9 rounded-full object-cover border border-white"
                  src={loggedInUser.profile_image || assets.profile_pic}
                  alt="profile"
                />
                <img className="w-3" src={assets.dropdown_icon} alt="dropdown" />
              </div>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 bg-[#002c48]/90 border border-gray-600 rounded-lg shadow-lg min-w-[160px]">
                  <ul className="flex flex-col text-gray-200">
                    <li
                      onClick={() => {
                        navigate(`/my-profile/${loggedInUser.user_id}`);
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-[#01a59f] rounded-t cursor-pointer"
                    >
                      My Profile
                    </li>
                    <li
                      onClick={() => {
                        navigate("/my-appointments");
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-[#01a59f] cursor-pointer"
                    >
                      My Appointments
                    </li>
                    <li
                      onClick={() => {
                        handleLogout();
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-[#dc5d26] rounded-b cursor-pointer"
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate("/signin")}
              className="hidden md:block bg-white text-[#dc5d26] px-6 py-2 rounded-full font-medium shadow-md hover:scale-105 transition-transform duration-300"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setShowMenu(true)}
            className="w-7 cursor-pointer md:hidden"
            src={assets.menu_icon}
            alt="menu"
          />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 shadow-lg z-50 transform transition-transform duration-300 ease-in-out 
        ${showMenu ? "translate-x-0" : "translate-x-full"} 
        bg-gradient-to-b from-[#dc5d26] to-[#01a59f]`}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/20">
          <h1
            className="text-xl font-bold cursor-pointer"
            onClick={() => {
              navigate("/");
              setShowMenu(false);
            }}
          >
            MediPlus
          </h1>
          <img
            onClick={() => setShowMenu(false)}
            className="w-6 cursor-pointer"
            src={assets.cross_icon}
            alt="close"
          />
        </div>

        <ul className="flex flex-col gap-6 p-6 text-lg font-medium">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              onClick={() => setShowMenu(false)}
              className="hover:text-yellow-200 transition"
            >
              {link.label}
            </NavLink>
          ))}

          {loggedInUser ? (
            <>
              <p
                onClick={() => {
                  navigate(`/my-profile/${loggedInUser.user_id}`);
                  setShowMenu(false);
                }}
                className="hover:text-yellow-200 cursor-pointer"
              >
                My Profile
              </p>
              <p
                onClick={() => {
                  navigate("/my-appointments");
                  setShowMenu(false);
                }}
                className="hover:text-yellow-200 cursor-pointer"
              >
                My Appointments
              </p>
              <p
                onClick={() => {
                  handleLogout();
                  setShowMenu(false);
                }}
                className="hover:text-red-300 cursor-pointer"
              >
                Logout
              </p>
            </>
          ) : (
            <button
              onClick={() => {
                navigate("/signin");
                setShowMenu(false);
              }}
              className="bg-white text-[#dc5d26] px-6 py-3 rounded-full font-medium shadow-md hover:scale-105 transition-transform duration-300"
            >
              Sign In
            </button>
          )}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;

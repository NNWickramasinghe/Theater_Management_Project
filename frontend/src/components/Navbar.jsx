import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaHome,
  FaImage,
  FaTicketAlt,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaInfoCircle,
  FaCogs,
  FaUsers,
  FaEdit,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Get user from localStorage
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const navLinks = [
    { to: "/home", label: "Dashboard", icon: FaHome, isRoute: true },
    { to: "/movies", label: "Manage Movies", icon: FaFilm, isRoute: true },
    { to: "/users", label: "Manage Users", icon: FaUsers, isRoute: true },
    { to: "/upcoming", label: "Upcoming", icon: FaTicketAlt, isRoute: true },
    { to: "/settings", label: "Settings", icon: FaCogs, isRoute: true },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gradient-to-r from-purple-900/95 to-pink-900/95 backdrop-blur-md shadow-lg py-2"
            : "bg-gradient-to-r from-purple-900 to-pink-900 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/home" className="flex items-center space-x-2 group">
              <FaFilm className="text-3xl text-pink-400 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
                CineMagic Admin
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;

                return link.isRoute ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-200 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-300"
                  >
                    <Icon className="text-sm" />
                    <span>{link.label}</span>
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.to}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-200 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-300"
                  >
                    <Icon className="text-sm" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Logout */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-3 mr-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 flex items-center justify-center">
                  <FaUser className="text-white text-sm" />
                </div>
                <span className="text-white text-sm font-medium">
                  {user?.name || "Admin"}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="group flex items-center space-x-2 border-2 border-pink-400/50 px-4 py-2 rounded-full hover:bg-white hover:border-white transition-all duration-300 hover:scale-105"
              >
                <FaSignOutAlt className="text-pink-400 group-hover:text-purple-600 transition-colors" />
                <span className="text-white group-hover:text-purple-600 font-medium">
                  Logout
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden transition-all duration-300 overflow-hidden ${
              isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;

                return link.isRoute ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-200 hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon />
                    <span className="font-medium">{link.label}</span>
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.to}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-200 hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon />
                    <span className="font-medium">{link.label}</span>
                  </a>
                );
              })}

              {/* Mobile User */}
              <div className="pt-4 mt-4 border-t border-white/20">
                <div className="flex items-center space-x-3 px-4 py-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 flex items-center justify-center">
                    <FaUser className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      {user?.name || "Admin User"}
                    </p>
                    <p className="text-gray-300 text-sm">
                      {user?.email || "admin@cinemagic.com"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-gray-200 hover:bg-white/10 rounded-lg"
                >
                  <FaSignOutAlt />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-20"></div>

      {/* Page Content */}
      <Outlet />
    </>
  );
};

export default Navbar;

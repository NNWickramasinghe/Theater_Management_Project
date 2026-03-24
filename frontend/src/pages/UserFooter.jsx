import React from "react";
import {
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFilm,
} from "react-icons/fa";

const UserFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="overflow-x-hidden">
      {/* FOOTER */}
      <footer id="userfooter" className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <FaFilm className="text-3xl text-pink-400" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  CineMagic
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Experience cinema like never before with state-of-the-art
                technology and unparalleled comfort.
              </p>
              <div className="flex items-center space-x-2 text-pink-400">
                <FaHeart className="text-xl" />
                <span className="text-gray-300">
                  Your favorite cinema destination
                </span>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                Contact Info
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-pink-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    123 Cinema Street, Movie City, MC 12345
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-pink-400 flex-shrink-0" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="text-pink-400 flex-shrink-0" />
                  <span className="text-gray-400">info@cinemagic.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaClock className="text-pink-400 flex-shrink-0" />
                  <span className="text-gray-400">Open 24/7 • 365 days</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#movie"
                    className="text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    Movies
                  </a>
                </li>
              </ul>
            </div>

            {/* Working Hours & Social */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                Working Hours
              </h3>
              <div className="space-y-2 text-gray-400">
                <p>Monday - Friday: 10:00 AM - 6:00 PM</p>
                <p>Saturday - Sunday: 9:00 AM - 3:00 PM</p>
                <p className="text-pink-400 mt-2">Holidays: 24 Hours Open</p>
              </div>

              {/* Social Media Links */}
              <div className="pt-4">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 transition-colors duration-300"
                  >
                    <FaFacebook size={20} className="text-white" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 transition-colors duration-300"
                  >
                    <FaTwitter size={20} className="text-white" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 transition-colors duration-300"
                  >
                    <FaYoutube size={20} className="text-white" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 transition-colors duration-300"
                  >
                    <FaInstagram size={20} className="text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} CineMagic. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserFooter;

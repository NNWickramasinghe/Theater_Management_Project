import React from "react";
import {
  FaInfoCircle,
  FaHeart,
  FaStar,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaRegSmile,
} from "react-icons/fa";

const UserAbout = () => {
  return (
    <section id="userabout" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            About Us
          </h2>
          <div className="w-24 h-1 bg-pink-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Welcome to CineMagic - Where Entertainment Meets Innovation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-pink-100 p-3 rounded-full">
                <FaInfoCircle className="text-2xl text-pink-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                  Our Story
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Founded in 2020, CineMagic has revolutionized the cinema
                  experience by combining state-of-the-art technology with
                  unparalleled comfort. We believe that watching a movie should
                  be more than just entertainment - it should be an experience
                  to remember.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-pink-100 p-3 rounded-full">
                <FaHeart className="text-2xl text-pink-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide the ultimate cinematic experience with cutting-edge
                  technology, comfortable seating, and exceptional service,
                  making every visit magical and memorable for our guests.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-pink-100 p-3 rounded-full">
                <FaStar className="text-2xl text-pink-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To become the leading cinema chain known for innovation,
                  customer satisfaction, and creating magical moments that bring
                  stories to life on the big screen.
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-pink-500" />
                <span className="text-gray-600">123 Cinema Street</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaPhone className="text-pink-500" />
                <span className="text-gray-600">+1 234 567 890</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaEnvelope className="text-pink-500" />
                <span className="text-gray-600">info@cinemagic.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaClock className="text-pink-500" />
                <span className="text-gray-600">Open 24/7</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Cinema Interior"
              className="rounded-lg shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-pink-500 text-white p-6 rounded-lg shadow-xl">
              <p className="text-3xl font-bold">5+</p>
              <p className="text-sm opacity-90">Years of Excellence</p>
            </div>
            <div className="absolute -top-6 -right-6 bg-purple-600 text-white p-4 rounded-lg shadow-xl">
              <FaRegSmile className="text-3xl mb-1" />
              <p className="text-sm">1000+ Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserAbout;

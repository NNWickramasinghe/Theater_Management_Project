import React, { useState } from "react";
import axios from "axios";
import {
  FaFilm,
  FaTicketAlt,
  FaPlus,
  FaImage,
  FaInfoCircle,
  FaHeart,
  FaTrash,
  FaTag,
  FaDollarSign,
  FaHashtag,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaStar,
  FaUtensils,
  FaChair,
  FaWifi,
  FaAccessibleIcon,
  FaCreditCard,
  FaUsers,
  FaClock,
  FaCalendar,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaArrowRight,
  FaCheckCircle,
  FaRegSmile,
  FaRegStar,
} from "react-icons/fa";

const UserHome = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const services = [
    {
      icon: <FaTicketAlt className="text-4xl text-pink-500" />,
      title: "Online Booking",
      description:
        "Book your tickets anytime, anywhere with our seamless online booking system",
      features: [
        "Instant Confirmation",
        "Multiple Payment Options",
        "Flexible Cancellation",
      ],
    },
    {
      icon: <FaUtensils className="text-4xl text-pink-500" />,
      title: "Premium Food Court",
      description:
        "Enjoy delicious snacks and beverages from our premium food court",
      features: ["Gourmet Popcorn", "Cold Beverages", "Combo Deals"],
    },
    {
      icon: <FaChair className="text-4xl text-pink-500" />,
      title: "Luxury Seating",
      description:
        "Experience ultimate comfort with our premium seating options",
      features: ["Recliner Seats", "Extra Legroom", "Personal Tables"],
    },
    {
      icon: <FaWifi className="text-4xl text-pink-500" />,
      title: "Free WiFi",
      description:
        "Stay connected with our high-speed WiFi throughout the theater",
      features: ["High Speed", "Secure Connection", "Unlimited Access"],
    },
    {
      icon: <FaAccessibleIcon className="text-4xl text-pink-500" />,
      title: "Accessibility",
      description:
        "Wheelchair accessible facilities for our specially-abled guests",
      features: ["Wheelchair Access", "Assistive Devices", "Trained Staff"],
    },
    {
      icon: <FaStar className="text-4xl text-pink-500" />,
      title: "VIP Experience",
      description:
        "Exclusive VIP lounges and priority services for premium members",
      features: ["Private Lounge", "Priority Entry", "Personal Butler"],
    },
  ];

  const stats = [
    {
      number: "50K+",
      label: "Happy Customers",
      icon: <FaHeart className="text-pink-500" />,
    },
    {
      number: "100+",
      label: "Movies Screened",
      icon: <FaFilm className="text-pink-500" />,
    },
    {
      number: "24/7",
      label: "Customer Support",
      icon: <FaClock className="text-pink-500" />,
    },
    {
      number: "5",
      label: "Premium Screens",
      icon: <FaRegStar className="text-pink-500" />,
    },
  ];

  

  const features = [
    "State-of-the-art Dolby Atmos Sound",
    "4K Laser Projection",
    "Comfortable Recliner Seats",
    "Online Booking & Mobile Tickets",
    "Premium Food & Beverages",
    "VIP Lounge Access",
  ];

  return (
    <div className="overflow-x-hidden bg-gradient-to-br from-purple-50 to-pink-50">
      {/* ========== HOME SECTION ========== */}
      <section id="userhome" className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Cinema"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>

        <div className="relative h-full flex items-center justify-center text-white text-center">
          <div className="animate-fadeIn max-w-4xl px-4">
            <FaFilm className="text-8xl mx-auto text-pink-400 mb-6 animate-bounce" />
            <h1 className="text-6xl md:text-7xl font-bold mb-4">CineMagic</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Experience Cinema Like Never Before
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg"
              >
                <FaCheckCircle className="text-pink-500 text-xl flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS SECTION ========== */}
      <section className="py-16 bg-gradient-to-r from-purple-800 to-pink-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center transform hover:scale-110 transition-transform"
              >
                <div className="text-4xl mb-2 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-lg opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      

      {/* Add global styles */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes scroll {
            0% {
              transform: translateY(0);
              opacity: 1;
            }
            100% {
              transform: translateY(10px);
              opacity: 0;
            }
          }

          .animate-fadeIn {
            animation: fadeIn 1s ease-out;
          }

          .animate-scroll {
            animation: scroll 1.5s infinite;
          }
        `}
      </style>
    </div>
  );
};

export default UserHome;

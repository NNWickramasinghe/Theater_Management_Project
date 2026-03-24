import React, { useState } from "react";
import {
  FaTicketAlt,
  FaUtensils,
  FaChair,
  FaWifi,
  FaAccessibleIcon,
  FaStar,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const UserServices = () => {
  const [activeFeature, setActiveFeature] = useState(null);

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

  return (
    <section
      id="userservices"
      className="py-24 bg-gradient-to-br from-purple-50 to-pink-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-pink-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience world-class amenities and services designed for your
            comfort
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              onMouseEnter={() => setActiveFeature(index)}
              onMouseLeave={() => setActiveFeature(null)}
            >
              <div className="p-8">
                <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-pink-500 transition-colors">
                  <div className="group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 text-gray-800">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <div
                  className={`space-y-2 transition-all duration-300 ${
                    activeFeature === index
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0 overflow-hidden"
                  }`}
                >
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <FaCheckCircle className="text-pink-500 mr-2 text-sm" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="mt-4 text-pink-500 font-semibold hover:text-pink-700 transition-colors flex items-center group">
                  Learn More
                  <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserServices;

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  FaFilm,
  FaTrash,
  FaImage,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

const Gallery = () => {
  /* ---------- STATES ---------- */

  const [galleryList, setGalleryList] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  // Refs for scroll functionality
  const scrollContainerRef = useRef(null);

  /* ---------- FETCH GALLERY ---------- */

  const fetchGallery = async () => {
    try {
      const res = await axios.get("http://localhost:8081/gallery");
      console.log(res.data); // check data
      setGalleryList(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  /* ---------- OPEN MODAL ---------- */

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  /* ---------- SCROLL FUNCTIONS ---------- */

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 min-h-screen">
      {/* VIEW GALLERY - HORIZONTAL SCROLL */}
      <section id="usergallery" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Gallery Images
            </h2>
            <div className="w-24 h-1 bg-pink-500 mx-auto"></div>
            <p className="text-gray-600 mt-4">
              Scroll sideways to view all images
            </p>
          </div>

          {galleryList.length === 0 ? (
            <div className="text-center py-16">
              <FaImage className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No images in gallery yet</p>
            </div>
          ) : (
            <div className="relative group">
              {/* Scroll Buttons */}
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-pink-500 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -ml-4 hover:scale-110"
                aria-label="Scroll left"
              >
                <FaChevronLeft size={24} />
              </button>

              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-pink-500 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mr-4 hover:scale-110"
                aria-label="Scroll right"
              >
                <FaChevronRight size={24} />
              </button>

              {/* Scrollable Container */}
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto scrollbar-hide space-x-6 pb-6 px-2"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                {galleryList.map((item, index) => (
                  <div
                    key={item.imageId}
                    className="flex-none w-80 bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl group/image cursor-pointer"
                    onClick={() => openModal(item)}
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={`http://localhost:8081/uploads/${item.eventImage}`}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover transform group-hover/image:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white text-purple-600 px-4 py-2 rounded-full font-semibold flex items-center space-x-2">
                          <FaEye />
                          <span>View</span>
                        </div>
                      </div>

                      {/* Image Counter Badge */}
                      <div className="absolute top-3 right-3 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        #{index + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Scroll Indicator */}
              <div className="flex justify-center space-x-2 mt-6">
                <span className="text-sm text-gray-500">
                  {galleryList.length}{" "}
                  {galleryList.length === 1 ? "image" : "images"} • Scroll for
                  more
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-6xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`http://localhost:8081/uploads/${selectedImage.eventImage}`}
              alt="Enlarged view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all hover:scale-110"
            >
              <FaTimes size={24} />
            </button>

            {/* Navigation Arrows in Modal */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryList.findIndex(
                  (img) => img.imageId === selectedImage.imageId,
                );
                const prevIndex =
                  currentIndex > 0 ? currentIndex - 1 : galleryList.length - 1;
                setSelectedImage(galleryList[prevIndex]);
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all hover:scale-110"
            >
              <FaChevronLeft size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryList.findIndex(
                  (img) => img.imageId === selectedImage.imageId,
                );
                const nextIndex =
                  currentIndex < galleryList.length - 1 ? currentIndex + 1 : 0;
                setSelectedImage(galleryList[nextIndex]);
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all hover:scale-110"
            >
              <FaChevronRight size={24} />
            </button>

            {/* Image Counter in Modal */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
              {galleryList.findIndex(
                (img) => img.imageId === selectedImage.imageId,
              ) + 1}{" "}
              / {galleryList.length}
            </div>
          </div>
        </div>
      )}

      {/* Add global styles for hiding scrollbar */}
      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </div>
  );
};

export default Gallery;


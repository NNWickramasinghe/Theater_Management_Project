import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  FaFilm,
  FaPlus,
  FaTrash,
  FaImage,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

const Gallery = () => {
  /* ---------- STATES ---------- */

  const [newGallery, setNewGallery] = useState(null);
  const [galleryList, setGalleryList] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Refs for scroll functionality
  const scrollContainerRef = useRef(null);

  /* ---------- FETCH GALLERY ---------- */

  const fetchGallery = async () => {
    try {
      const res = await axios.get("http://localhost:8081/gallery");
      console.log(res.data); //  check data
      setGalleryList(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  /* ---------- SAVE IMAGE ---------- */

  const handleGallerySubmit = async () => {
    if (!newGallery) {
      alert("Please select an image");
      return;
    }

    try {
      const formData = new FormData();

      // IMPORTANT field name must match backend
      formData.append("eventImage", newGallery);

      await axios.post("http://localhost:8081/gallery", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Gallery Saved Successfully!");

      setNewGallery(null);
      setPreviewImage(null);

      fetchGallery();
    } catch (err) {
      console.log(err);
    }
  };

  /* ---------- DELETE IMAGE ---------- */

  const handleDelete = async (id) => {
    if (!id) return;

    if (window.confirm("Are you sure you want to delete this image?")) {
      try {
        await axios.delete(`http://localhost:8081/gallery/${id}`);
        alert("Image Deleted Successfully");
        fetchGallery(); // refresh gallery after deletion
      } catch (err) {
        console.log(err);
      }
    }
  };

  /* ---------- HANDLE FILE SELECTION ---------- */

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    setNewGallery(file);

    // Create preview URL
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPreviewImage(previewUrl);
    }
  };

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
      {/* UPLOAD SECTION */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-pink-100 p-3 rounded-full">
                <FaImage className="text-3xl text-pink-500" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
              Upload Gallery Image
            </h2>
            <p className="text-center text-gray-500 mb-8">
              Share your memorable moments with us
            </p>

            <div className="space-y-6">
              {/* File Input with Preview */}
              <div className="relative border-2 border-dashed border-pink-200 rounded-lg p-6 text-center hover:border-pink-500 transition-colors">
                {previewImage ? (
                  <div className="space-y-4">
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="max-h-48 mx-auto rounded-lg shadow-md"
                    />
                    <button
                      onClick={() => {
                        setNewGallery(null);
                        setPreviewImage(null);
                      }}
                      className="text-sm text-red-500 hover:text-red-700"
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <>
                    <FaPlus className="text-4xl text-pink-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-2">
                      Click to select or drag and drop
                    </p>
                    <p className="text-sm text-gray-400">
                      PNG, JPG, JPEG up to 10MB
                    </p>
                  </>
                )}

                <input
                  type="file"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept="image/*"
                />
              </div>

              <button
                onClick={handleGallerySubmit}
                disabled={!newGallery}
                className={`w-full py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2 ${
                  newGallery
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <FaPlus className="mr-2" />
                <span>Upload to Gallery</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VIEW GALLERY - HORIZONTAL SCROLL */}
      <section className="py-16 px-6">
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
              <p className="text-gray-400">Upload your first image above</p>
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
                    className="flex-none w-80 bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl group/image"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300">
                        {/* View Button */}
                        <button
                          onClick={() => openModal(item)}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-purple-600 px-4 py-2 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center space-x-2"
                        >
                          <FaEye />
                          <span>View</span>
                        </button>

                        {/* Image Counter Badge */}
                        <div className="absolute top-3 right-3 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                          #{index + 1}
                        </div>
                      </div>
                    </div>

                    {/* Image Info Bar */}
                    <div className="p-4 flex justify-between items-center bg-white">
                      

                      <button
                        onClick={() => handleDelete(item.imageId)}
                        className="bg-red-50 text-red-500 p-2 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300 group/delete"
                        title="Delete image"
                      >
                        <FaTrash className="group-hover/delete:scale-110 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Scroll Indicator Dots */}
              <div className="flex justify-center space-x-2 mt-6">
                <div className="w-16 h-1 bg-pink-200 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-pink-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-sm text-gray-500">
                  {galleryList.length} images • Scroll for more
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

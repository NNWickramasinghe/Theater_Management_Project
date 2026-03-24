import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaCalendarAlt,
  FaClock,
  FaTicketAlt,
  FaDollarSign,
  FaChevronLeft,
  FaChevronRight,
  FaEdit,
  FaTrash,
  FaImage,
  FaStar,
  FaHeart,
} from "react-icons/fa";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8081/ticket");

      const groupedMovies = {};

      res.data.forEach((item) => {
        if (!groupedMovies[item.posterId]) {
          groupedMovies[item.posterId] = {
            posterId: item.posterId,
            posterName: item.posterName,
            posterDate: item.posterDate,
            posterTime: item.posterTime,
            posterImage: item.posterImage,
            cleanImageUrl: item.posterImage,
            tickets: [],
          };
        }

        groupedMovies[item.posterId].tickets.push({
          description: item.ticketDescription,
          price: item.ticketPrice,
          qty: item.ticketQty,
        });
      });

      setMovies(Object.values(groupedMovies));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        await axios.delete(`http://localhost:8081/movie/${id}`);
        fetchMovies();
      } catch (err) {
        console.log(err);
      }
    }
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

  /* ---------- VIEW MOVIE DETAILS ---------- */
  const viewMovieDetails = (movie) => {
    setSelectedMovie(movie);
  };

  const closeMovieDetails = () => {
    setSelectedMovie(null);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #aaa4b8 0%, #b89cae 100%)",
      padding: "40px 20px",
    },
    header: {
      textAlign: "center",
      marginBottom: "50px",
    },
    title: {
      fontSize: "3rem",
      color: "white",
      marginBottom: "10px",
      fontWeight: "700",
      letterSpacing: "2px",
      textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
    },
    subtitle: {
      color: "rgba(255,255,255,0.9)",
      fontSize: "1.2rem",
      fontWeight: "300",
    },
    moviesSection: {
      maxWidth: "1400px",
      margin: "0 auto",
      position: "relative",
    },
    scrollContainer: {
      display: "flex",
      overflowX: "auto",
      gap: "30px",
      padding: "20px 10px",
      scrollbarWidth: "none",
      msOverflowStyle: "none",
      WebkitOverflowScrolling: "touch",
    },
    movieCard: {
      flex: "0 0 auto",
      width: "320px",
      backgroundColor: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(107, 70, 193, 0.3)",
      transition: "all 0.3s ease",
      cursor: "pointer",
      transform: "scale(1)",
      border: "1px solid rgba(194, 134, 172, 0.2)",
      ":hover": {
        transform: "scale(1.05) translateY(-10px)",
        boxShadow: "0 30px 60px rgba(196, 174, 188, 0.4)",
      },
    },
    imageContainer: {
      position: "relative",
      width: "100%",
      height: "400px",
      overflow: "hidden",
      backgroundColor: "#f8f0ff",
    },
    posterImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },
    imageOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      background:
        "linear-gradient(to top, rgba(141, 133, 158, 0.9), rgba(248, 209, 234, 0.7))",
      padding: "30px 20px 20px",
      color: "white",
      transform: "translateY(100%)",
      transition: "transform 0.3s ease",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    detailsContainer: {
      padding: "20px",
    },
    movieName: {
      fontSize: "1.5rem",
      fontWeight: "700",
      color: "#b89ff9",
      marginBottom: "15px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    dateTimeContainer: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "15px",
      padding: "10px",
      background: "linear-gradient(135deg, #cdaded 0%, #eca8c8 100%)",
      borderRadius: "10px",
    },
    dateTimeItem: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "5px",
    },
    dateTimeLabel: {
      fontSize: "0.75rem",
      color: "#e6dff7",
      textTransform: "uppercase",
      fontWeight: "600",
    },
    dateTimeValue: {
      fontSize: "1rem",
      color: "#c9469b",
      fontWeight: "600",
    },
    ticketsPreview: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "10px",
      padding: "10px",
      background: "linear-gradient(135deg, #958ca9 0%, #866479 100%)",
      borderRadius: "8px",
      color: "white",
    },
    ticketCount: {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      fontWeight: "600",
    },
    viewButton: {
      backgroundColor: "white",
      color: "#fec0e7",
      border: "none",
      padding: "8px 20px",
      borderRadius: "25px",
      fontSize: "0.9rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    },
    buttonContainer: {
      display: "flex",
      gap: "10px",
      marginTop: "15px",
    },
    updateBtn: {
      flex: 1,
      background: "linear-gradient(135deg, #746a8c 0%, #5f5477 100%)",
      color: "white",
      border: "none",
      padding: "10px",
      borderRadius: "8px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "5px",
      fontWeight: "600",
      transition: "all 0.3s",
      ":hover": {
        background: "linear-gradient(135deg, #70619a 0%, #6b46c1 100%)",
        transform: "scale(1.02)",
      },
    },
    deleteBtn: {
      flex: 1,
      background: "linear-gradient(135deg, #8b6f80 0%, #855b70 100%)",
      color: "white",
      border: "none",
      padding: "10px",
      borderRadius: "8px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "5px",
      fontWeight: "600",
      transition: "all 0.3s",
      ":hover": {
        background: "linear-gradient(135deg, #b83280 0%, #d53a9d 100%)",
        transform: "scale(1.02)",
      },
    },
    scrollButton: {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 10,
      backgroundColor: "white",
      border: "none",
      borderRadius: "50%",
      width: "50px",
      height: "50px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "0 4px 15px rgba(107, 70, 193, 0.3)",
      transition: "all 0.3s",
      color: "#d53a9d",
      fontSize: "1.5rem",
    },
    leftButton: {
      left: "-20px",
    },
    rightButton: {
      right: "-20px",
    },
    emptyState: {
      textAlign: "center",
      padding: "60px",
      color: "white",
      fontSize: "1.2rem",
      background: "rgba(255,255,255,0.1)",
      borderRadius: "20px",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.2)",
    },
    // Modal Styles - Updated to match theme
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(107, 70, 193, 0.9)",
      backdropFilter: "blur(8px)",
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
    },
    modalContent: {
      backgroundColor: "white",
      borderRadius: "20px",
      maxWidth: "800px",
      width: "90%",
      maxHeight: "90vh",
      overflow: "auto",
      position: "relative",
      boxShadow: "0 30px 60px rgba(213, 58, 157, 0.3)",
    },
    modalHeader: {
      position: "relative",
      height: "300px",
      overflow: "hidden",
    },
    modalImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    modalClose: {
      position: "absolute",
      top: "20px",
      right: "20px",
      backgroundColor: "white",
      border: "none",
      borderRadius: "50%",
      width: "40px",
      height: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "1.5rem",
      color: "#d53a9d",
      transition: "all 0.3s",
      zIndex: 10,
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      fontWeight: "bold",
    },
    modalBody: {
      padding: "30px",
    },
    modalTitle: {
      fontSize: "2rem",
      color: "#6b46c1",
      marginBottom: "20px",
      borderBottom: "2px solid #d53a9d",
      paddingBottom: "10px",
    },
    modalInfo: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
      padding: "20px",
      background: "linear-gradient(135deg, #faf5ff 0%, #fff0f7 100%)",
      borderRadius: "10px",
    },
    modalInfoItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    modalInfoText: {
      display: "flex",
      flexDirection: "column",
    },
    modalInfoLabel: {
      fontSize: "0.9rem",
      color: "#6b46c1",
      fontWeight: "600",
    },
    modalInfoValue: {
      fontSize: "1.1rem",
      fontWeight: "600",
      color: "#d53a9d",
    },
    ticketList: {
      display: "grid",
      gap: "15px",
    },
    ticketItem: {
      background: "linear-gradient(135deg, #faf5ff 0%, #fff0f7 100%)",
      padding: "15px",
      borderRadius: "10px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "10px",
      border: "1px solid rgba(213, 58, 157, 0.2)",
    },
    ticketType: {
      fontSize: "0.9rem",
      color: "#6b46c1",
      fontWeight: "600",
    },
    ticketPrice: {
      fontSize: "1.1rem",
      fontWeight: "600",
      color: "#d53a9d",
    },
    ticketQty: {
      fontSize: "1rem",
      fontWeight: "500",
      color: "#6b46c1",
    },
    sectionTitle: {
      fontSize: "1.3rem",
      marginBottom: "15px",
      color: "#6b46c1",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Movie Posters Collection</h1>
        <p style={styles.subtitle}>Scroll horizontally to browse all movies</p>
      </div>

      {movies.length === 0 ? (
        <div style={styles.emptyState}>
          <FaImage size={50} style={{ marginBottom: "20px", opacity: 0.7 }} />
          <p>No movies in collection</p>
        </div>
      ) : (
        <div style={styles.moviesSection}>
          {/* Scroll Buttons */}
          <button
            onClick={scrollLeft}
            style={{ ...styles.scrollButton, ...styles.leftButton }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#d53a9d";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#d53a9d";
            }}
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={scrollRight}
            style={{ ...styles.scrollButton, ...styles.rightButton }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#d53a9d";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#d53a9d";
            }}
          >
            <FaChevronRight />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            style={styles.scrollContainer}
            className="scrollbar-hide"
          >
            {movies.map((movie) => (
              <div
                key={movie.posterId}
                style={styles.movieCard}
                onMouseEnter={(e) => {
                  const overlay =
                    e.currentTarget.querySelector(".image-overlay");
                  if (overlay) overlay.style.transform = "translateY(0)";
                }}
                onMouseLeave={(e) => {
                  const overlay =
                    e.currentTarget.querySelector(".image-overlay");
                  if (overlay) overlay.style.transform = "translateY(100%)";
                }}
              >
                {/* Image */}
                <div style={styles.imageContainer}>
                  <img
                    src={`http://localhost:8081${movie.posterImage}`}
                    alt={movie.posterName}
                    style={styles.posterImage}
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div
                    style={{
                      display: "none",
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#f8f0ff",
                    }}
                  >
                    <FaFilm size={50} color="#d53a9d" />
                  </div>

                  {/* Hover Overlay */}
                  <div className="image-overlay" style={styles.imageOverlay}>
                    <button
                      style={styles.viewButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        viewMovieDetails(movie);
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#d53a9d";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "white";
                        e.currentTarget.style.color = "#d53a9d";
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div style={styles.detailsContainer}>
                  <h3 style={styles.movieName}>{movie.posterName}</h3>

                  <div style={styles.dateTimeContainer}>
                    <div style={styles.dateTimeItem}>
                      <FaCalendarAlt color="#d53a9d" />
                      <span style={styles.dateTimeLabel}>Date</span>
                      <span style={styles.dateTimeValue}>
                        {movie.posterDate}
                      </span>
                    </div>

                    <div style={styles.dateTimeItem}>
                      <FaClock color="#d53a9d" />
                      <span style={styles.dateTimeLabel}>Time</span>
                      <span style={styles.dateTimeValue}>
                        {movie.posterTime}
                      </span>
                    </div>
                  </div>

                  {/* Ticket Preview */}
                  <div style={styles.ticketsPreview}>
                    <div style={styles.ticketCount}>
                      <FaTicketAlt />
                      <span>{movie.tickets.length} ticket types</span>
                    </div>
                    <div style={styles.ticketCount}>
                      <FaDollarSign />
                      <span>
                        LKR {Math.min(...movie.tickets.map((t) => t.price))}
                      </span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div style={styles.buttonContainer}>
                    <button
                      style={styles.updateBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/update/${movie.posterId}`);
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "linear-gradient(135deg, #553c9a 0%, #6b46c1 100%)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "linear-gradient(135deg, #6b46c1 0%, #805ad5 100%)";
                      }}
                    >
                      <FaEdit /> Update
                    </button>

                    <button
                      style={styles.deleteBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(movie.posterId);
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "linear-gradient(135deg, #b83280 0%, #d53a9d 100%)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "linear-gradient(135deg, #d53a9d 0%, #ed64a6 100%)";
                      }}
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div
            style={{ textAlign: "center", marginTop: "30px", color: "white" }}
          >
            <FaHeart
              style={{ marginRight: "8px", color: "rgba(255,255,255,0.8)" }}
            />
            <span style={{ opacity: 0.9 }}>
              {movies.length} movies • Scroll for more
            </span>
            <FaHeart
              style={{ marginLeft: "8px", color: "rgba(255,255,255,0.8)" }}
            />
          </div>
        </div>
      )}

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div style={styles.modalOverlay} onClick={closeMovieDetails}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <img
                src={`http://localhost:8081${selectedMovie.posterImage}`}
                alt={selectedMovie.posterName}
                style={styles.modalImage}
              />
              <button style={styles.modalClose} onClick={closeMovieDetails}>
                ×
              </button>
            </div>

            <div style={styles.modalBody}>
              <h2 style={styles.modalTitle}>{selectedMovie.posterName}</h2>

              <div style={styles.modalInfo}>
                <div style={styles.modalInfoItem}>
                  <FaCalendarAlt color="#d53a9d" size={20} />
                  <div style={styles.modalInfoText}>
                    <span style={styles.modalInfoLabel}>Release Date</span>
                    <span style={styles.modalInfoValue}>
                      {selectedMovie.posterDate}
                    </span>
                  </div>
                </div>

                <div style={styles.modalInfoItem}>
                  <FaClock color="#d53a9d" size={20} />
                  <div style={styles.modalInfoText}>
                    <span style={styles.modalInfoLabel}>Show Time</span>
                    <span style={styles.modalInfoValue}>
                      {selectedMovie.posterTime}
                    </span>
                  </div>
                </div>

                <div style={styles.modalInfoItem}>
                  <FaTicketAlt color="#d53a9d" size={20} />
                  <div style={styles.modalInfoText}>
                    <span style={styles.modalInfoLabel}>Total Tickets</span>
                    <span style={styles.modalInfoValue}>
                      {selectedMovie.tickets.reduce(
                        (sum, t) => sum + parseInt(t.qty),
                        0,
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <h3 style={styles.sectionTitle}>
                <FaStar style={{ marginRight: "10px", color: "#d53a9d" }} />
                Ticket Details
              </h3>

              <div style={styles.ticketList}>
                {selectedMovie.tickets.map((ticket, index) => (
                  <div key={index} style={styles.ticketItem}>
                    <div>
                      <div style={styles.ticketType}>Ticket Type</div>
                      <div style={{ fontSize: "1rem", fontWeight: "500" }}>
                        {ticket.description}
                      </div>
                    </div>
                    <div>
                      <div style={styles.ticketType}>Price</div>
                      <div style={styles.ticketPrice}>LKR {ticket.price}</div>
                    </div>
                    <div>
                      <div style={styles.ticketType}>Available</div>
                      <div style={styles.ticketQty}>{ticket.qty} tickets</div>
                    </div>
                  </div>
                ))}
              </div>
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

export default MovieList;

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
  FaImage,
  FaHeart,
  FaMapMarkerAlt,
  FaHistory,
} from "react-icons/fa";

const UserMovieList = () => {
  const [movies, setMovies] = useState([]);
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
            posterVenue: item.posterVenue || "Main Theater",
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

  /* ---------- BOOK NOW FUNCTION ---------- */
  const handleBookNow = (movieId) => {
    navigate(`/book-ticket?movieId=${movieId}`);
  };

  

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f3e5f5 0%, #e1f5fe 100%)",
      padding: "40px 20px",
      fontFamily: "'Poppins', sans-serif",
    },
    header: {
      textAlign: "center",
      marginBottom: "50px",
      position: "relative",
    },
    title: {
      fontSize: "3rem",
      color: "#5e35b1",
      marginBottom: "10px",
      fontWeight: "700",
      letterSpacing: "2px",
      textShadow: "2px 2px 4px rgba(94, 53, 177, 0.1)",
    },
    subtitle: {
      color: "#7b1fa2",
      fontSize: "1.2rem",
      fontWeight: "300",
    },
    bookingsButtonWrapper: {
      position: "absolute",
      top: "0",
      right: "0",
    },
    bookingsButton: {
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
      color: "white",
      border: "none",
      padding: "12px 24px",
      borderRadius: "10px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.3s",
      boxShadow: "0 4px 10px rgba(94, 53, 177, 0.2)",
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
      width: "380px",
      backgroundColor: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 10px 30px rgba(94, 53, 177, 0.1)",
      transition: "all 0.3s ease",
      cursor: "pointer",
      transform: "scale(1)",
      border: "1px solid #ede7f6",
    },
    imageContainer: {
      position: "relative",
      width: "100%",
      height: "250px",
      overflow: "hidden",
      backgroundColor: "#f3e5f5",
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
        "linear-gradient(to top, rgba(94, 53, 177, 0.8), transparent)",
      padding: "20px",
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
      color: "#5e35b1",
      marginBottom: "10px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    venueInfo: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "10px",
      color: "#7b1fa2",
      fontSize: "1rem",
      background: "#f3e5f5",
      padding: "8px 12px",
      borderRadius: "10px",
    },
    dateTimeContainer: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "15px",
      padding: "12px",
      background: "linear-gradient(135deg, #d1c4e9 0%, #b3e5fc 100%)",
      borderRadius: "10px",
      color: "#311b92",
    },
    dateTimeItem: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "5px",
    },
    dateTimeLabel: {
      fontSize: "0.75rem",
      color: "#4527a0",
      textTransform: "uppercase",
      fontWeight: "600",
    },
    dateTimeValue: {
      fontSize: "1rem",
      color: "#311b92",
      fontWeight: "600",
    },
    ticketsPreview: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "15px",
      padding: "12px",
      background: "#f3e5f5",
      borderRadius: "10px",
    },
    ticketCount: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "600",
      color: "#5e35b1",
    },
    buttonContainer: {
      display: "flex",
      gap: "10px",
      marginTop: "15px",
    },
    bookBtn: {
      flex: 1,
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
      color: "white",
      border: "none",
      padding: "14px",
      borderRadius: "10px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      fontWeight: "600",
      fontSize: "1rem",
      transition: "all 0.3s",
      boxShadow: "0 5px 15px rgba(94, 53, 177, 0.2)",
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
      boxShadow: "0 4px 15px rgba(94, 53, 177, 0.2)",
      transition: "all 0.3s",
      color: "#5e35b1",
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
      color: "#5e35b1",
      fontSize: "1.2rem",
      background: "rgba(255,255,255,0.7)",
      borderRadius: "20px",
      backdropFilter: "blur(10px)",
      border: "2px solid white",
    },
    ticketDetailsSection: {
      marginTop: "20px",
      padding: "15px",
      background: "#f3e5f5",
      borderRadius: "10px",
    },
    ticketDetailsTitle: {
      fontSize: "1.2rem",
      color: "#5e35b1",
      marginBottom: "15px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    ticketDetailsList: {
      display: "grid",
      gap: "12px",
    },
    ticketDetailsItem: {
      background: "white",
      padding: "15px",
      borderRadius: "10px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: "10px",
      border: "1px solid #d1c4e9",
    },
    ticketDetailsType: {
      fontSize: "0.9rem",
      color: "#7b1fa2",
      fontWeight: "600",
    },
    ticketDetailsPrice: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#5e35b1",
    },
    ticketDetailsQty: {
      fontSize: "1rem",
      fontWeight: "500",
      color: "#311b92",
    },
    heartIcon: {
      color: "#9575cd",
      margin: "0 5px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Now Showing</h1>
        <p style={styles.subtitle}>
          <FaHeart style={styles.heartIcon} /> Browse and book tickets for the
          latest movies <FaHeart style={styles.heartIcon} />
        </p>
        
      </div>

      {movies.length === 0 ? (
        <div style={styles.emptyState}>
          <FaFilm
            size={50}
            style={{ marginBottom: "20px", opacity: 0.7, color: "#5e35b1" }}
          />
          <p>No movies available at the moment</p>
        </div>
      ) : (
        <div style={styles.moviesSection}>
          {/* Scroll Buttons */}
          <button
            onClick={scrollLeft}
            style={{ ...styles.scrollButton, ...styles.leftButton }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#5e35b1";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#5e35b1";
            }}
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={scrollRight}
            style={{ ...styles.scrollButton, ...styles.rightButton }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#5e35b1";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#5e35b1";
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
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 40px rgba(94, 53, 177, 0.15)";
                }}
                onMouseLeave={(e) => {
                  const overlay =
                    e.currentTarget.querySelector(".image-overlay");
                  if (overlay) overlay.style.transform = "translateY(100%)";
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 30px rgba(94, 53, 177, 0.1)";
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
                      if (e.target.nextSibling) {
                        e.target.nextSibling.style.display = "flex";
                      }
                    }}
                  />
                  <div
                    style={{
                      display: "none",
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#f3e5f5",
                    }}
                  >
                    <FaFilm size={50} color="#5e35b1" />
                  </div>

                  {/* Hover Overlay with quick info */}
                  <div className="image-overlay" style={styles.imageOverlay}>
                    <span style={{ fontSize: "1rem", fontWeight: "600" }}>
                      {movie.tickets.length} ticket types available
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div style={styles.detailsContainer}>
                  <h3 style={styles.movieName}>{movie.posterName}</h3>

                  {/* Venue */}
                  <div style={styles.venueInfo}>
                    <FaMapMarkerAlt color="#5e35b1" />
                    <span>{movie.posterVenue}</span>
                  </div>

                  {/* Date and Time */}
                  <div style={styles.dateTimeContainer}>
                    <div style={styles.dateTimeItem}>
                      <FaCalendarAlt />
                      <span style={styles.dateTimeLabel}>Date</span>
                      <span style={styles.dateTimeValue}>
                        {new Date(movie.posterDate).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </span>
                    </div>
                    <div style={styles.dateTimeItem}>
                      <FaClock />
                      <span style={styles.dateTimeLabel}>Time</span>
                      <span style={styles.dateTimeValue}>
                        {movie.posterTime}
                      </span>
                    </div>
                  </div>

                  {/* Full Ticket Details */}
                  <div style={styles.ticketDetailsSection}>
                    <div style={styles.ticketDetailsTitle}>
                      <FaTicketAlt color="#5e35b1" /> Ticket Details
                    </div>
                    <div style={styles.ticketDetailsList}>
                      {movie.tickets.map((ticket, index) => (
                        <div key={index} style={styles.ticketDetailsItem}>
                          <div>
                            <div style={styles.ticketDetailsType}>Type</div>
                            <div
                              style={{
                                fontSize: "1rem",
                                fontWeight: "500",
                                color: "#311b92",
                              }}
                            >
                              {ticket.description}
                            </div>
                          </div>
                          <div>
                            <div style={styles.ticketDetailsType}>Price</div>
                            <div style={styles.ticketDetailsPrice}>
                              LKR {ticket.price}
                            </div>
                          </div>
                          <div>
                            <div style={styles.ticketDetailsType}>
                              Available
                            </div>
                            <div style={styles.ticketDetailsQty}>
                              {ticket.qty}{" "}
                              {ticket.qty === 1 ? "ticket" : "tickets"}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Book Now Button */}
                  <div style={styles.buttonContainer}>
                    <button
                      style={styles.bookBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookNow(movie.posterId);
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.02)";
                        e.currentTarget.style.boxShadow =
                          "0 10px 20px rgba(94, 53, 177, 0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          "0 5px 15px rgba(94, 53, 177, 0.2)";
                      }}
                    >
                      <FaTicketAlt /> BOOK NOW
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div
            style={{ textAlign: "center", marginTop: "40px", color: "#5e35b1" }}
          >
            <FaHeart style={styles.heartIcon} />
            <span style={{ opacity: 0.9, fontSize: "1.1rem" }}>
              {movies.length} movies showing
            </span>
            <FaHeart style={styles.heartIcon} />
          </div>
        </div>
      )}

      {/* Add global styles */}
      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
          
          * {
            font-family: 'Poppins', sans-serif;
          }
        `}
      </style>
    </div>
  );
};

export default UserMovieList;

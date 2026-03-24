import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaCalendarAlt,
  FaClock,
  FaTicketAlt,
  FaDollarSign,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaShoppingCart,
  FaHistory,
  FaCheckCircle,
  FaExclamationCircle,
  FaUser,
} from "react-icons/fa";

const UserTicketBooking = () => {
  const [movie, setMovie] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [userBookings, setUserBookings] = useState([]);
  const [showBookings, setShowBookings] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  const movieId = new URLSearchParams(location.search).get("movieId");

  // Styles object - defined at the top before any returns
  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f3e5f5 0%, #e1f5fe 100%)",
      padding: "40px 20px",
      fontFamily: "'Poppins', sans-serif",
    },
    backButton: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "white",
      color: "#5e35b1",
      border: "none",
      padding: "10px 20px",
      borderRadius: "10px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      marginBottom: "30px",
      transition: "all 0.3s",
      boxShadow: "0 4px 10px rgba(94, 53, 177, 0.1)",
    },
    userInfo: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "white",
      padding: "15px 30px",
      borderRadius: "10px",
      marginBottom: "30px",
      boxShadow: "0 4px 15px rgba(94, 53, 177, 0.1)",
    },
    userGreeting: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      fontSize: "1.1rem",
      color: "#333",
    },
    userIcon: {
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
      color: "white",
      width: "45px",
      height: "45px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
    },
    userName: {
      fontWeight: "700",
      color: "#5e35b1",
    },
    viewBookingsBtn: {
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
      color: "white",
      border: "none",
      padding: "10px 25px",
      borderRadius: "10px",
      fontSize: "0.95rem",
      fontWeight: "600",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      transition: "all 0.3s",
      boxShadow: "0 4px 10px rgba(94, 53, 177, 0.2)",
    },
    bookingContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
    },
    mainContent: {
      display: "grid",
      gridTemplateColumns: showBookings ? "1fr 1fr" : "1fr",
      gap: "30px",
      transition: "all 0.3s",
    },
    bookingCard: {
      background: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(94, 53, 177, 0.1)",
    },
    movieSummary: {
      display: "flex",
      gap: "30px",
      padding: "30px",
      background: "linear-gradient(135deg, #f3e5f5 0%, #e1f5fe 100%)",
    },
    movieImage: {
      width: "200px",
      height: "250px",
      objectFit: "cover",
      borderRadius: "10px",
      boxShadow: "0 10px 20px rgba(94, 53, 177, 0.2)",
    },
    movieInfo: {
      flex: 1,
    },
    movieTitle: {
      fontSize: "2.5rem",
      color: "#5e35b1",
      marginBottom: "15px",
    },
    movieDetail: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "10px",
      fontSize: "1.1rem",
      color: "#333",
      background: "rgba(255,255,255,0.7)",
      padding: "10px 15px",
      borderRadius: "10px",
    },
    formContainer: {
      padding: "30px",
    },
    formTitle: {
      fontSize: "1.8rem",
      color: "#5e35b1",
      marginBottom: "25px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    formGroup: {
      marginBottom: "25px",
    },
    label: {
      display: "block",
      fontSize: "1.1rem",
      fontWeight: "600",
      color: "#5e35b1",
      marginBottom: "10px",
    },
    select: {
      width: "100%",
      padding: "14px",
      fontSize: "1rem",
      border: "2px solid #d1c4e9",
      borderRadius: "10px",
      outline: "none",
      cursor: "pointer",
      backgroundColor: "#f3e5f5",
      color: "#311b92",
    },
    input: {
      width: "100%",
      padding: "14px",
      fontSize: "1rem",
      border: "2px solid #d1c4e9",
      borderRadius: "10px",
      outline: "none",
      backgroundColor: "#f3e5f5",
      color: "#311b92",
    },
    ticketInfo: {
      background: "#f3e5f5",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "25px",
    },
    ticketInfoRow: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "12px",
      fontSize: "1.1rem",
      color: "#311b92",
    },
    totalPrice: {
      fontSize: "1.8rem",
      fontWeight: "700",
      color: "#5e35b1",
      textAlign: "right",
      marginTop: "25px",
      padding: "20px",
      background: "#f3e5f5",
      borderRadius: "10px",
    },
    bookButton: {
      width: "100%",
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
      color: "white",
      border: "none",
      padding: "16px",
      borderRadius: "10px",
      fontSize: "1.2rem",
      fontWeight: "600",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      transition: "all 0.3s",
      marginTop: "30px",
      boxShadow: "0 10px 20px rgba(94, 53, 177, 0.2)",
    },
    message: {
      padding: "15px 20px",
      borderRadius: "10px",
      marginBottom: "25px",
      textAlign: "center",
      fontSize: "1rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
    },
    bookingsSection: {
      background: "white",
      borderRadius: "20px",
      padding: "30px",
      boxShadow: "0 20px 40px rgba(94, 53, 177, 0.1)",
    },
    bookingsTitle: {
      fontSize: "1.8rem",
      color: "#5e35b1",
      marginBottom: "25px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    bookingsTable: {
      width: "100%",
      borderCollapse: "collapse",
      background: "white",
      borderRadius: "10px",
      overflow: "hidden",
    },
    tableHeader: {
      background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
    },
    tableHeaderCell: {
      padding: "15px",
      textAlign: "left",
      fontSize: "1rem",
      fontWeight: "600",
      color: "white",
    },
    tableRow: {
      borderBottom: "2px solid #f3e5f5",
      transition: "background 0.3s",
      backgroundColor: "white",
    },
    tableCell: {
      padding: "15px",
      fontSize: "0.95rem",
      color: "#311b92",
    },
    statusBadge: {
      padding: "6px 15px",
      borderRadius: "20px",
      fontSize: "0.85rem",
      fontWeight: "600",
      display: "inline-block",
    },
    noBookings: {
      textAlign: "center",
      padding: "50px",
      color: "#5e35b1",
      fontSize: "1.2rem",
      background: "#f3e5f5",
      borderRadius: "10px",
    },
    loadingContainer: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #f3e5f5 0%, #e1f5fe 100%)",
    },
    loadingSpinner: {
      width: "60px",
      height: "60px",
      border: "6px solid #ffffff",
      borderTop: "6px solid #5e35b1",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
      marginBottom: "20px",
    },
    toggleButton: {
      background: "transparent",
      border: "2px solid #5e35b1",
      color: "#5e35b1",
      padding: "12px 25px",
      borderRadius: "10px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginTop: "25px",
      transition: "all 0.3s",
      marginLeft: "auto",
      marginRight: "auto",
    },
  };

  // Get user from localStorage (set during login)
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // Redirect to login if no user
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    if (!movieId) {
      navigate("/userhome");
    }
  }, [movieId, navigate]);

  useEffect(() => {
    if (movieId && user) {
      fetchMovieDetails();
      fetchUserBookings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId, user]);

  const fetchMovieDetails = async () => {
    try {
      // Get poster with tickets using your existing endpoint
      const res = await axios.get(`http://localhost:8081/ticket`);

      // Find the specific movie
      const movieData = res.data.find(
        (item) => item.posterId === parseInt(movieId),
      );

      if (movieData) {
        // Group tickets for this movie
        const groupedMovie = {
          posterId: movieData.posterId,
          posterName: movieData.posterName,
          posterDate: movieData.posterDate,
          posterTime: movieData.posterTime,
          posterImage: movieData.posterImage,
          posterVenue: movieData.posterVenue || "Main Theater",
          tickets: [],
        };

        // Get all tickets for this movie
        res.data.forEach((item) => {
          if (item.posterId === parseInt(movieId)) {
            groupedMovie.tickets.push({
              ticketId: item.ticketId,
              description: item.ticketDescription,
              price: item.ticketPrice,
              qty: item.ticketQty,
            });
          }
        });

        setMovie(groupedMovie);
      } else {
        setMessage({
          type: "error",
          text: "Movie not found",
        });
      }
    } catch (err) {
      console.log(err);
      setMessage({
        type: "error",
        text: "Error loading movie details",
      });
    }
  };

  const fetchUserBookings = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8081/user-bookings?userEmail=${user.email}`,
      );
      setUserBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!selectedTicket) {
      setMessage({
        type: "error",
        text: "Please select a ticket type",
      });
      return;
    }

    const selectedTicketData = movie.tickets?.find(
      (t) => t.description === selectedTicket,
    );

    if (selectedTicketData && selectedTicketData.qty < quantity) {
      setMessage({
        type: "error",
        text: `Only ${selectedTicketData.qty} tickets available`,
      });
      return;
    }

    setLoading(true);
    try {
      const bookingData = {
        movieId: movie.posterId,
        ticketId: selectedTicketData.ticketId,
        ticketDescription: selectedTicket,
        quantity: quantity,
        price: selectedTicketData.price,
        totalPrice: selectedTicketData.price * quantity,
        userEmail: user.email,
        userName: user.name,
      };

      const response = await axios.post(
        "http://localhost:8081/book-ticket",
        bookingData,
      );

      if (response.data.success) {
        setMessage({
          type: "success",
          text: "Tickets booked successfully!",
        });

        // Refresh data
        fetchMovieDetails();
        fetchUserBookings();

        // Clear form
        setSelectedTicket("");
        setQuantity(1);

        // Navigate to bookings page after 2 seconds
        setTimeout(() => {
          navigate("/user-bookings");
        }, 2000);
      } else {
        setMessage({
          type: "error",
          text: response.data.message || "Error booking tickets",
        });
      }
    } catch (err) {
      console.log(err);
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Error booking tickets",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Conditional return - now styles is defined
  if (!movie && movieId) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingSpinner}></div>
        <p>Loading movie details...</p>
      </div>
    );
  }

  const selectedTicketData = movie?.tickets?.find(
    (t) => t.description === selectedTicket,
  );

  // Update message style dynamically
  const messageStyle = {
    ...styles.message,
    backgroundColor: message.type === "success" ? "#e8f5e9" : "#ffebee",
    color: message.type === "success" ? "#2e7d32" : "#c62828",
    border:
      message.type === "success" ? "2px solid #a5d6a7" : "2px solid #ef9a9a",
  };

  return (
    <div style={styles.container}>
      <button
        style={styles.backButton}
        onClick={() => navigate("/userhome")}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateX(-5px)";
          e.currentTarget.style.boxShadow = "0 6px 15px rgba(94, 53, 177, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateX(0)";
          e.currentTarget.style.boxShadow = "0 4px 10px rgba(94, 53, 177, 0.1)";
        }}
      >
        <FaArrowLeft /> Back to Movies
      </button>

      {/* User Info Bar */}
      {user && (
        <div style={styles.userInfo}>
          <div style={styles.userGreeting}>
            <div style={styles.userIcon}>
              <FaUser />
            </div>
            <div>
              Welcome, <span style={styles.userName}>{user.name}</span>
              <div
                style={{ fontSize: "0.9rem", color: "#666", marginTop: "4px" }}
              >
                {user.email}
              </div>
            </div>
          </div>
          <button
            style={styles.viewBookingsBtn}
            onClick={() => setShowBookings(!showBookings)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 8px 20px rgba(94, 53, 177, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 10px rgba(94, 53, 177, 0.2)";
            }}
          >
            <FaHistory />
            {showBookings ? "Hide My Bookings" : "My Bookings"}
          </button>
        </div>
      )}

      <div style={styles.bookingContainer}>
        <div style={styles.mainContent}>
          {/* Booking Form */}
          <div style={styles.bookingCard}>
            {movie && (
              <>
                <div style={styles.movieSummary}>
                  <img
                    src={`http://localhost:8081${movie.posterImage}`}
                    alt={movie.posterName}
                    style={styles.movieImage}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/200x250?text=Movie+Poster";
                    }}
                  />
                  <div style={styles.movieInfo}>
                    <h1 style={styles.movieTitle}>{movie.posterName}</h1>
                    <div style={styles.movieDetail}>
                      <FaMapMarkerAlt color="#5e35b1" />
                      <strong>Venue:</strong> {movie.posterVenue}
                    </div>
                    <div style={styles.movieDetail}>
                      <FaCalendarAlt color="#5e35b1" />
                      <strong>Date:</strong>{" "}
                      {new Date(movie.posterDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                    <div style={styles.movieDetail}>
                      <FaClock color="#5e35b1" />
                      <strong>Time:</strong> {movie.posterTime}
                    </div>
                  </div>
                </div>

                <div style={styles.formContainer}>
                  <h2 style={styles.formTitle}>
                    <FaTicketAlt color="#5e35b1" /> Book Your Tickets
                  </h2>

                  {message.text && (
                    <div style={messageStyle}>
                      {message.type === "success" ? (
                        <FaCheckCircle />
                      ) : (
                        <FaExclamationCircle />
                      )}
                      {message.text}
                    </div>
                  )}

                  <form onSubmit={handleBooking}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Select Ticket Type:</label>
                      <select
                        style={styles.select}
                        value={selectedTicket}
                        onChange={(e) => setSelectedTicket(e.target.value)}
                        required
                      >
                        <option value="">Choose a ticket type</option>
                        {movie.tickets?.map((ticket, index) => (
                          <option key={index} value={ticket.description}>
                            {ticket.description} - LKR {ticket.price}
                            {ticket.qty > 0
                              ? ` (${ticket.qty} available)`
                              : " (Sold Out)"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {selectedTicketData && (
                      <div style={styles.ticketInfo}>
                        <div style={styles.ticketInfoRow}>
                          <span>Price per ticket:</span>
                          <strong>LKR {selectedTicketData.price}</strong>
                        </div>
                        <div style={styles.ticketInfoRow}>
                          <span>Available tickets:</span>
                          <strong
                            style={{
                              color:
                                selectedTicketData.qty > 10
                                  ? "#4caf50"
                                  : selectedTicketData.qty > 5
                                    ? "#ff9800"
                                    : "#f44336",
                            }}
                          >
                            {selectedTicketData.qty} tickets left
                          </strong>
                        </div>
                      </div>
                    )}

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Quantity:</label>
                      <input
                        type="number"
                        min="1"
                        max={selectedTicketData?.qty || 1}
                        style={styles.input}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(parseInt(e.target.value) || 1)
                        }
                        required
                        disabled={!selectedTicketData}
                      />
                    </div>

                    {selectedTicketData && (
                      <div style={styles.totalPrice}>
                        Total: LKR {selectedTicketData.price * quantity}
                      </div>
                    )}

                    <button
                      type="submit"
                      style={styles.bookButton}
                      disabled={
                        loading ||
                        !selectedTicketData ||
                        selectedTicketData.qty === 0
                      }
                      onMouseEnter={(e) => {
                        if (!e.currentTarget.disabled) {
                          e.currentTarget.style.transform = "scale(1.02)";
                          e.currentTarget.style.boxShadow =
                            "0 15px 30px rgba(94, 53, 177, 0.3)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          "0 10px 20px rgba(94, 53, 177, 0.2)";
                      }}
                    >
                      {loading ? (
                        "Processing..."
                      ) : (
                        <>
                          <FaShoppingCart /> Confirm Booking
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>

          {/* User Bookings History */}
          {showBookings && (
            <div style={styles.bookingsSection}>
              <h2 style={styles.bookingsTitle}>
                <FaHistory color="#5e35b1" /> My Booking History
              </h2>

              {userBookings.length === 0 ? (
                <div style={styles.noBookings}>
                  <FaTicketAlt size={60} color="#d1c4e9" />
                  <p>No bookings yet. Book your first movie!</p>
                </div>
              ) : (
                <table style={styles.bookingsTable}>
                  <thead style={styles.tableHeader}>
                    <tr>
                      <th style={styles.tableHeaderCell}>Movie</th>
                      <th style={styles.tableHeaderCell}>Ticket Type</th>
                      <th style={styles.tableHeaderCell}>Qty</th>
                      <th style={styles.tableHeaderCell}>Total</th>
                      <th style={styles.tableHeaderCell}>Booking Date</th>
                      <th style={styles.tableHeaderCell}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userBookings.map((booking, index) => (
                      <tr
                        key={index}
                        style={styles.tableRow}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#f3e5f5";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "white";
                        }}
                      >
                        <td style={styles.tableCell}>
                          <FaFilm
                            style={{ marginRight: "8px", color: "#5e35b1" }}
                          />
                          {booking.movieName}
                        </td>
                        <td style={styles.tableCell}>
                          {booking.ticketDescription}
                        </td>
                        <td style={styles.tableCell}>{booking.quantity}</td>
                        <td style={styles.tableCell}>
                          LKR {booking.totalPrice}
                        </td>
                        <td style={styles.tableCell}>
                          {formatDate(booking.bookingDate)}
                        </td>
                        <td style={styles.tableCell}>
                          <span
                            style={{
                              ...styles.statusBadge,
                              background:
                                booking.status === "confirmed"
                                  ? "#e8f5e9"
                                  : "#ffebee",
                              color:
                                booking.status === "confirmed"
                                  ? "#2e7d32"
                                  : "#c62828",
                              border:
                                booking.status === "confirmed"
                                  ? "2px solid #a5d6a7"
                                  : "2px solid #ef9a9a",
                            }}
                          >
                            {booking.status === "confirmed"
                              ? "Confirmed"
                              : "Cancelled"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>

        {!showBookings && (
          <button
            style={styles.toggleButton}
            onClick={() => setShowBookings(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#5e35b1";
            }}
          >
            <FaHistory /> View My Booking History
          </button>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          tr:last-child {
            border-bottom: none;
          }
          
          select:hover, input:hover {
            border-color: #5e35b1 !important;
          }
        `}
      </style>
    </div>
  );
};

export default UserTicketBooking;

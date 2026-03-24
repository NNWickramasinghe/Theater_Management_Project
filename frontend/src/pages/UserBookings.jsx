import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaCalendarAlt,
  FaClock,
  FaTicketAlt,
  FaArrowLeft,
  FaHistory,
  FaUser,
  FaRupeeSign,
} from "react-icons/fa";

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    }
  }, [user]);

  const fetchUserBookings = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8081/user-bookings?userEmail=${user.email}`,
      );
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bookings:", error);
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

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f3e5f5 0%, #e1f5fe 100%)",
      padding: "40px 20px",
      fontFamily: "'Poppins', sans-serif",
    },
    header: {
      maxWidth: "1200px",
      margin: "0 auto",
      marginBottom: "30px",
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
      marginBottom: "20px",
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
    title: {
      fontSize: "2rem",
      color: "#5e35b1",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "30px",
    },
    bookingsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
      gap: "25px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    bookingCard: {
      background: "white",
      borderRadius: "15px",
      overflow: "hidden",
      boxShadow: "0 10px 20px rgba(94, 53, 177, 0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
    },
    movieImage: {
      width: "100%",
      height: "200px",
      objectFit: "cover",
    },
    bookingInfo: {
      padding: "20px",
    },
    movieTitle: {
      fontSize: "1.3rem",
      fontWeight: "700",
      color: "#5e35b1",
      marginBottom: "12px",
    },
    bookingDetail: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "10px",
      fontSize: "0.95rem",
      color: "#555",
    },
    ticketType: {
      display: "inline-block",
      background: "#f3e5f5",
      padding: "5px 12px",
      borderRadius: "20px",
      fontSize: "0.85rem",
      fontWeight: "600",
      color: "#5e35b1",
      marginTop: "10px",
    },
    price: {
      fontSize: "1.5rem",
      fontWeight: "700",
      color: "#5e35b1",
      marginTop: "15px",
      textAlign: "right",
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
    noBookings: {
      textAlign: "center",
      padding: "60px",
      background: "white",
      borderRadius: "20px",
      maxWidth: "500px",
      margin: "0 auto",
    },
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingSpinner}></div>
        <p>Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>

        {user && (
          <div style={styles.userInfo}>
            <div style={styles.userGreeting}>
              <div style={styles.userIcon}>
                <FaUser />
              </div>
              <div>
                Welcome, <span style={styles.userName}>{user.name}</span>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "#666",
                    marginTop: "4px",
                  }}
                >
                  {user.email}
                </div>
              </div>
            </div>
          </div>
        )}

        <h1 style={styles.title}>
          <FaHistory color="#5e35b1" /> My Booking History
        </h1>
      </div>

      {bookings.length === 0 ? (
        <div style={styles.noBookings}>
          <FaTicketAlt size={80} color="#d1c4e9" />
          <h3 style={{ color: "#5e35b1", marginTop: "20px" }}>
            No Bookings Yet
          </h3>
          <p style={{ color: "#666", marginTop: "10px" }}>
            You haven't booked any tickets yet. Start exploring movies!
          </p>
          <button
            onClick={() => navigate("/userhome")}
            style={{
              marginTop: "20px",
              padding: "12px 30px",
              background: "linear-gradient(135deg, #9575cd 0%, #64b5f6 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Browse Movies
          </button>
        </div>
      ) : (
        <div style={styles.bookingsGrid}>
          {bookings.map((booking) => (
            <div
              key={booking.bookingId}
              style={styles.bookingCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 15px 30px rgba(94, 53, 177, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 20px rgba(94, 53, 177, 0.1)";
              }}
            >
              <img
                src={`http://localhost:8081${booking.posterImage}`}
                alt={booking.movieName}
                style={styles.movieImage}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/350x200?text=Movie";
                }}
              />
              <div style={styles.bookingInfo}>
                <h3 style={styles.movieTitle}>{booking.movieName}</h3>
                <div style={styles.bookingDetail}>
                  <FaTicketAlt color="#5e35b1" />
                  <span>{booking.ticketDescription}</span>
                </div>
                <div style={styles.bookingDetail}>
                  <FaCalendarAlt color="#5e35b1" />
                  <span>{formatDate(booking.bookingDate)}</span>
                </div>
                <div style={styles.bookingDetail}>
                  <strong>Quantity:</strong> {booking.quantity} ticket(s)
                </div>
                <div style={styles.price}>
                  <FaRupeeSign size={14} /> {booking.totalPrice}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default UserBookings;

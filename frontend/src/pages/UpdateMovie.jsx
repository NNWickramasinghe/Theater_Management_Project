import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { FaPlus, FaTrash } from "react-icons/fa";

function UpdateMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    posterName: "",
    posterDate: "",
    posterTime: "",
    posterImage: null,
    existingImage: "",
  });

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imagePreview, setImagePreview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMovieData();
  }, [id]);

  const fetchMovieData = async () => {
    try {
      const response = await axios.get("http://localhost:8081/ticket");
      const movieData = response.data.filter(
        (m) => m.posterId === parseInt(id),
      );

      if (movieData.length > 0) {
        const firstMovie = movieData[0];

        setMovie({
          posterName: firstMovie.posterName,
          posterDate: firstMovie.posterDate
            ? firstMovie.posterDate.split("T")[0]
            : "",
          posterTime: firstMovie.posterTime
            ? firstMovie.posterTime.slice(0, 5)
            : "",
          posterImage: null,
          existingImage: firstMovie.posterImage,
        });

        setImagePreview(
          `http://localhost:8081/images/${firstMovie.posterImage}`,
        );

        // Group tickets by unique ticketId
        const ticketMap = new Map();

        movieData.forEach((item) => {
          if (!ticketMap.has(item.ticketId)) {
            ticketMap.set(item.ticketId, {
              id: item.ticketId,
              description: item.ticketDescription || "",
              price: item.ticketPrice || "",
              qty: item.ticketQty || "",
            });
          }
        });

        const movieTickets = Array.from(ticketMap.values()).map((ticket) => ({
          ...ticket,
          uniqueKey: `existing_${ticket.id}_${Date.now()}_${Math.random()}`,
        }));

        setTickets(
          movieTickets.length > 0
            ? movieTickets
            : [
                {
                  uniqueKey: `temp_${Date.now()}_${Math.random()}`,
                  id: null,
                  description: "",
                  price: "",
                  qty: "",
                },
              ],
        );
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movie data:", error);
      setLoading(false);
      alert("Error loading movie data");
    }
  };

  const addTicket = () => {
    const newTicket = {
      uniqueKey: `temp_${Date.now()}_${Math.random()}_${tickets.length}`,
      id: null,
      description: "",
      price: "",
      qty: "",
    };
    setTickets([...tickets, newTicket]);
  };

  const removeTicket = (uniqueKey) => {
    if (tickets.length > 1) {
      setTickets(tickets.filter((ticket) => ticket.uniqueKey !== uniqueKey));
    } else {
      alert("At least one ticket is required");
    }
  };

  const handleTicketChange = (uniqueKey, field, value) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.uniqueKey === uniqueKey ? { ...ticket, [field]: value } : ticket,
      ),
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMovie({ ...movie, posterImage: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateSubmit = async () => {
    // Validation
    if (!movie.posterName.trim()) {
      alert("Please enter movie name");
      return;
    }

    if (!movie.posterDate) {
      alert("Please select movie date");
      return;
    }

    if (!movie.posterTime) {
      alert("Please select movie time");
      return;
    }

    // Validate tickets
    for (let i = 0; i < tickets.length; i++) {
      if (!tickets[i].description.trim()) {
        alert(`Please enter description for Ticket ${i + 1}`);
        return;
      }

      if (!tickets[i].price) {
        alert(`Please enter price for Ticket ${i + 1}`);
        return;
      }

      if (!tickets[i].qty) {
        alert(`Please enter quantity for Ticket ${i + 1}`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("posterName", movie.posterName);
      formData.append("posterDate", movie.posterDate);
      formData.append("posterTime", movie.posterTime);

      if (movie.posterImage) {
        formData.append("image", movie.posterImage);
      } else {
        formData.append("posterImage", movie.existingImage);
      }

      // Separate tickets into update and create
      const ticketsToUpdate = tickets
        .filter((ticket) => ticket.id !== null && ticket.id !== undefined)
        .map((ticket) => ({
          id: ticket.id,
          description: ticket.description,
          price: ticket.price,
          qty: ticket.qty,
        }));

      const ticketsToCreate = tickets
        .filter((ticket) => !ticket.id)
        .map((ticket) => ({
          description: ticket.description,
          price: ticket.price,
          qty: ticket.qty,
        }));

      const ticketsPayload = {
        update: ticketsToUpdate,
        create: ticketsToCreate,
      };

      formData.append("tickets", JSON.stringify(ticketsPayload));

      const response = await axios.put(
        `http://localhost:8081/movie/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert(response.data.message || "Movie and tickets updated successfully!");

      // Navigate to admin home page (where MovieList is displayed)
      navigate("/home");
    } catch (error) {
      console.error("Update error:", error);
      alert(error.response?.data?.message || "Error updating movie/tickets");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Loading movie data...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "30px", color: "#333" }}>Update Movie</h2>

      {/* Movie Form */}
      <div
        style={{
          marginBottom: "30px",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "8px",
          background: "#f9f9f9",
        }}
      >
        <h3 style={{ marginBottom: "15px", color: "#555" }}>Movie Details</h3>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Movie Name:
          </label>
          <input
            type="text"
            value={movie.posterName}
            onChange={(e) => setMovie({ ...movie, posterName: e.target.value })}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Release Date:
          </label>
          <input
            type="date"
            value={movie.posterDate}
            onChange={(e) => setMovie({ ...movie, posterDate: e.target.value })}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Show Time:
          </label>
          <input
            type="time"
            value={movie.posterTime}
            onChange={(e) => setMovie({ ...movie, posterTime: e.target.value })}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Movie Poster:
          </label>
          {imagePreview && (
            <div style={{ marginTop: "10px", marginBottom: "10px" }}>
              <img
                src={imagePreview}
                alt="Current poster"
                style={{
                  width: "200px",
                  borderRadius: "5px",
                  border: "1px solid #ddd",
                }}
              />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImageChange} />
          <small style={{ color: "#666", display: "block", marginTop: "5px" }}>
            Leave empty to keep current image
          </small>
        </div>
      </div>

      {/* Tickets Section */}
      <div>
        <h3 style={{ marginBottom: "15px", color: "#555" }}>Ticket Details</h3>

        {tickets.map((ticket, index) => (
          <div
            key={ticket.uniqueKey}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "8px",
              position: "relative",
              backgroundColor: ticket.id ? "white" : "#fff9f0",
              borderLeft: ticket.id ? "4px solid #007bff" : "4px solid #28a745",
            }}
          >
            <h4 style={{ marginBottom: "10px", color: "#666" }}>
              Ticket {index + 1}
              {!ticket.id && (
                <span
                  style={{
                    color: "#28a745",
                    marginLeft: "10px",
                    fontSize: "12px",
                  }}
                >
                  (New)
                </span>
              )}
              {ticket.id && (
                <span
                  style={{
                    color: "#007bff",
                    marginLeft: "10px",
                    fontSize: "12px",
                  }}
                >
                  (Existing)
                </span>
              )}
            </h4>

            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                }}
              >
                Description:
              </label>
              <input
                type="text"
                value={ticket.description}
                onChange={(e) =>
                  handleTicketChange(
                    ticket.uniqueKey,
                    "description",
                    e.target.value,
                  )
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
                placeholder="e.g., VIP, Regular, Student"
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                }}
              >
                Price (LKR):
              </label>
              <input
                type="number"
                value={ticket.price}
                onChange={(e) =>
                  handleTicketChange(ticket.uniqueKey, "price", e.target.value)
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
                placeholder="0"
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                }}
              >
                Available Quantity:
              </label>
              <input
                type="number"
                value={ticket.qty}
                onChange={(e) =>
                  handleTicketChange(ticket.uniqueKey, "qty", e.target.value)
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
                placeholder="0"
              />
            </div>

            <button
              onClick={() => removeTicket(ticket.uniqueKey)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "#dc3545",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              <FaTrash /> Remove
            </button>
          </div>
        ))}

        <button
          onClick={addTicket}
          style={{
            background: "#28a745",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "30px",
          }}
        >
          <FaPlus /> Add Another Ticket
        </button>
      </div>

      {/* Submit Buttons */}
      <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
        <button
          onClick={handleUpdateSubmit}
          disabled={submitting}
          style={{
            background: submitting ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            padding: "12px 30px",
            borderRadius: "5px",
            cursor: submitting ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          {submitting ? "Updating..." : "Update Movie & Tickets"}
        </button>

        <button
          onClick={() => navigate("/home")}
          style={{
            background: "#6c757d",
            color: "white",
            border: "none",
            padding: "12px 30px",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default UpdateMovie;

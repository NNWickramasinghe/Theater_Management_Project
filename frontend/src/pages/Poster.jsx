import React, { useState } from "react";
import axios from "axios";
import { FaPlus, FaTrash } from "react-icons/fa";

const Poster = () => {
  /* ---------------- MOVIE STATE ---------------- */

  const [newPoster, setNewPoster] = useState({
    name: "",
    date: "",
    time: "",
    image: null,
  });

  /* ---------------- TICKET STATE ---------------- */

  const [tickets, setTickets] = useState([
    {
      id: 1,
      description: "",
      price: "",
      availableQty: "",
    },
  ]);

  /* ---------------- ADD TICKET ---------------- */

  const addTicket = () => {
    const newTicket = {
      id: tickets.length + 1,
      description: "",
      price: "",
      availableQty: "",
    };

    setTickets([...tickets, newTicket]);
  };

  /* ---------------- REMOVE TICKET ---------------- */

  const removeTicket = (id) => {
    setTickets(tickets.filter((ticket) => ticket.id !== id));
  };

  /* ---------------- UPDATE TICKET ---------------- */

  const handleTicketChange = (id, field, value) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === id ? { ...ticket, [field]: value } : ticket,
      ),
    );
  };

  /* ---------------- SAVE MOVIE + TICKETS ---------------- */

  const handleMovieTicketSubmit = async () => {
    /* -------- MOVIE VALIDATION -------- */

    if (!newPoster.name.trim()) {
      alert("Please enter movie name");
      return;
    }

    if (!newPoster.date) {
      alert("Please select movie date");
      return;
    }

    if (!newPoster.time) {
      alert("Please select movie time");
      return;
    }

    if (!newPoster.image) {
      alert("Please upload movie poster");
      return;
    }

    /* -------- TICKET VALIDATION -------- */

    for (let i = 0; i < tickets.length; i++) {
      if (!tickets[i].description.trim()) {
        alert(`Please enter description for Ticket ${i + 1}`);
        return;
      }

      if (!tickets[i].price) {
        alert(`Please enter price for Ticket ${i + 1}`);
        return;
      }

      if (!tickets[i].availableQty) {
        alert(`Please enter available quantity for Ticket ${i + 1}`);
        return;
      }
    }

    /* -------- SUBMIT DATA -------- */

    try {
      const formData = new FormData();

      // Movie fields
      formData.append("name", newPoster.name);
      formData.append("date", newPoster.date);
      formData.append("time", newPoster.time);

      if (newPoster.image) {
        formData.append("image", newPoster.image); // ✅ Match multer
      }

      const formattedTickets = tickets.map((ticket) => ({
        description: ticket.description,
        price: ticket.price,
        qty: ticket.availableQty,
      }));

      formData.append("tickets", JSON.stringify(formattedTickets));

      await axios.post("http://localhost:8081/movie", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Movie and Tickets Saved Successfully!");

      // Reset form
      setNewPoster({
        name: "",
        date: "",
        time: "",
        image: null,
      });

      setTickets([
        {
          id: 1,
          description: "",
          price: "",
          availableQty: "",
        },
      ]);
    } catch (err) {
      console.log(err);

      alert("Error saving movie/tickets");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Movie Management</h2>

      {/* Movie Form */}

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          placeholder="Movie Name"
          value={newPoster.name}
          onChange={(e) => setNewPoster({ ...newPoster, name: e.target.value })}
          className="border p-3 rounded"
        />

        <input
          type="date"
          value={newPoster.date}
          onChange={(e) => setNewPoster({ ...newPoster, date: e.target.value })}
          className="border p-3 rounded"
        />

        <input
          type="time"
          value={newPoster.time}
          onChange={(e) => setNewPoster({ ...newPoster, time: e.target.value })}
          className="border p-3 rounded"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setNewPoster({
              ...newPoster,
              image: e.target.files[0],
            })
          }
          className="border p-3 rounded"
        />
      </div>

      {/* Ticket Section */}

      <h2 className="text-3xl font-bold mb-6">Ticket Management</h2>

      {tickets.map((ticket, index) => (
        <div key={ticket.id} className="grid md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            placeholder="Description"
            value={ticket.description}
            onChange={(e) =>
              handleTicketChange(ticket.id, "description", e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Price"
            value={ticket.price}
            onChange={(e) =>
              handleTicketChange(ticket.id, "price", e.target.value)
            }
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Available Qty"
            value={ticket.availableQty}
            onChange={(e) =>
              handleTicketChange(ticket.id, "availableQty", e.target.value)
            }
            className="border p-3 rounded"
          />

          {tickets.length > 1 && (
            <button
              onClick={() => removeTicket(ticket.id)}
              className="text-red-500"
            >
              <FaTrash />
            </button>
          )}
        </div>
      ))}

      {/* Add Ticket Button */}

      <button onClick={addTicket} className="mb-6 text-blue-500">
        <FaPlus /> Add Ticket
      </button>

      {/* Submit Button */}

      <div>
        <button
          onClick={handleMovieTicketSubmit}
          className="bg-purple-600 text-white px-8 py-3 rounded"
        >
          Save Movie & Tickets
        </button>
      </div>
    </div>
  );
};

export default Poster;

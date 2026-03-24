import {
  createPoster,
  getPoster,
  updatePoster,
  deletePoster,
} from "../models/posterModel.js";
import { createTicket, updateTicket } from "../models/ticketModel.js";

// CREATE POSTER + TICKETS
export const poster = (req, res) => {
  try {
    const { name, date, time, tickets } = req.body;

    if (!name || !date || !time) {
      return res.status(400).json({ message: "Missing poster data" });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

    createPoster({ name, date, time, image }, (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Database error" });
      }

      const posterId = result.insertId;

      let ticketData = [];
      try {
        // Parse tickets if it's a string
        if (typeof tickets === "string") {
          ticketData = JSON.parse(tickets);
        } else if (Array.isArray(tickets)) {
          ticketData = tickets;
        } else {
          ticketData = [];
        }
      } catch (e) {
        console.log("Invalid tickets JSON:", e);
        ticketData = [];
      }

      if (ticketData && ticketData.length > 0) {
        let completedInserts = 0;
        let hasError = false;

        ticketData.forEach((ticket) => {
          createTicket(
            {
              ticketDescription: ticket.description,
              ticketPrice: ticket.price,
              ticketQty: ticket.qty,
            },
            posterId,
            (err2) => {
              if (err2) {
                console.log(err2);
                hasError = true;
              }
              completedInserts++;

              if (completedInserts === ticketData.length) {
                if (hasError) {
                  return res.status(500).json({
                    message: "Poster created but some tickets failed to save",
                  });
                }
                return res.json({
                  message: "Poster and tickets saved successfully",
                });
              }
            },
          );
        });
      } else {
        return res.json({ message: "Poster saved successfully" });
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

// VIEW POSTERS
export const viewPoster = (req, res) => {
  getPoster((err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// UPDATE POSTER + TICKETS
export const updateMovieController = (req, res) => {
  const id = req.params.id;

  // Get image filename
  let image = req.body.posterImage;
  if (req.file) {
    image = req.file.filename;
  }

  const posterData = {
    posterName: req.body.posterName,
    posterDate: req.body.posterDate,
    posterTime: req.body.posterTime,
    posterImage: image,
  };

  // Parse tickets data
  let ticketsData = { update: [], create: [] };
  try {
    if (req.body.tickets) {
      if (typeof req.body.tickets === "string") {
        ticketsData = JSON.parse(req.body.tickets);
      } else if (typeof req.body.tickets === "object") {
        ticketsData = req.body.tickets;
      }
    }
  } catch (e) {
    console.log("Error parsing tickets:", e);
    return res.status(400).json({ message: "Invalid tickets data format" });
  }

  // Ensure ticketsData has the expected structure
  if (!ticketsData.update) ticketsData.update = [];
  if (!ticketsData.create) ticketsData.create = [];

  // Update poster details first
  updatePoster(id, posterData, (err) => {
    if (err) {
      console.log("Error updating poster:", err);
      return res.status(500).json({ message: "Error updating movie" });
    }

    // Handle ticket updates
    if (ticketsData.update.length === 0 && ticketsData.create.length === 0) {
      return res.json({ message: "Movie Updated Successfully" });
    }

    let completedOperations = 0;
    const totalOperations =
      ticketsData.update.length + ticketsData.create.length;
    let hasError = false;

    // Update existing tickets
    if (ticketsData.update.length > 0) {
      ticketsData.update.forEach((ticket) => {
        if (!ticket.id) {
          completedOperations++;
          return;
        }

        updateTicket(
          ticket.id,
          {
            ticketDescription: ticket.description,
            ticketPrice: ticket.price,
            ticketQty: ticket.qty,
          },
          (err) => {
            if (err) {
              console.log("Error updating ticket:", err);
              hasError = true;
            }
            completedOperations++;

            if (completedOperations === totalOperations) {
              sendResponse();
            }
          },
        );
      });
    }

    // Create new tickets
    if (ticketsData.create.length > 0) {
      ticketsData.create.forEach((ticket) => {
        createTicket(
          {
            ticketDescription: ticket.description,
            ticketPrice: ticket.price,
            ticketQty: ticket.qty,
          },
          id,
          (err) => {
            if (err) {
              console.log("Error creating ticket:", err);
              hasError = true;
            }
            completedOperations++;

            if (completedOperations === totalOperations) {
              sendResponse();
            }
          },
        );
      });
    }

    function sendResponse() {
      if (hasError) {
        return res.status(500).json({
          message: "Movie updated but some tickets failed to save",
        });
      }
      return res.json({ message: "Movie and Tickets Updated Successfully" });
    }

    // If no operations were started (all tickets invalid)
    if (totalOperations === 0) {
      sendResponse();
    }
  });
};

// DELETE POSTER
export const deletePosterController = (req, res) => {
  const id = req.params.id;
  deletePoster(id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Poster Deleted Successfully" });
  });
};

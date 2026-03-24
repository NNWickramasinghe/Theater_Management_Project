import {
  createTicket, // Change from CreateTicket to createTicket (lowercase)
  deleteTicket,
  getTicket,
  updateTicket,
} from "../models/ticketModel.js";

// CREATE
export const ticket = (req, res) => {
  createTicket(req.body, (err, data) => {
    // Also update here
    if (err) return res.json(err);

    res.json({
      message: "Ticket Created Successfully",
    });
  });
};

// VIEW
export const viewTicket = (req, res) => {
  getTicket((err, data) => {
    if (err) return res.status(500).json(err);

    res.json(data);
  });
};

// UPDATE
export const updateTicketController = (req, res) => {
  const id = req.params.id;

  const ticketData = {
    ticketDescription: req.body.ticketDescription,
    ticketPrice: req.body.ticketPrice,
    ticketQty: req.body.ticketQty,
  };

  updateTicket(id, ticketData, (err) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Ticket Updated Successfully",
    });
  });
};

// DELETE
export const deleteTicketController = (req, res) => {
  const id = req.params.id;

  deleteTicket(id, (err) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Ticket Deleted Successfully",
    });
  });
};

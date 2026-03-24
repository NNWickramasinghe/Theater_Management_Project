import express from "express";
import { signup, login } from "../controllers/authController.js";
import verifyJwt from "../middleware/verifyJwt.js";
import upload from "../middleware/upload.js";
import {
  gallery,
  getGallery,
  deleteGalleryController,
} from "../controllers/galleryController.js";
import {
  poster,
  viewPoster,
  updateMovieController,
  deletePosterController,
} from "../controllers/posterController.js";
import {
  deleteTicketController,
  ticket,
  updateTicketController,
  viewTicket,
} from "../controllers/ticketController.js";

import {
  bookTicket,
  getUserBookings,
} from "../controllers/bookingController.js";

const router = express.Router();


// Auth routes
router.post("/signup", signup);
router.post("/login", login);

// Gallery
router.post("/gallery", upload.single("eventImage"), gallery);
router.get("/gallery", getGallery);
router.delete("/gallery/:id", deleteGalleryController);

// Movie / Poster
router.post("/movie", upload.single("image"), poster);
router.get("/movie", viewPoster);
router.put("/movie/:id", upload.single("image"), updateMovieController);
router.delete("/movie/:id", deletePosterController);

// Ticket routes
router.post("/ticket", ticket);
router.get("/ticket", viewTicket);
router.put("/ticket/:id", updateTicketController);
router.delete("/ticket/:id", deleteTicketController);

// Booking routes
router.post("/book-ticket", bookTicket);
router.get("/user-bookings", getUserBookings);

// Auth check
router.get("/checkauth", verifyJwt, (req, res) => {
  res.json("Authenticated");
});

export default router;

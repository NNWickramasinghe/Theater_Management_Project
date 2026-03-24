import db from "../config/db.js";

export const bookTicket = (req, res) => {
  const bookingData = req.body;

  console.log("Booking request received:", bookingData);

  // Validate required fields
  if (!bookingData.movieId || !bookingData.ticketId || !bookingData.userEmail) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
    });
  }

  // Check ticket availability from tickect_details table
  const checkAvailabilityQuery =
    "SELECT ticketQty FROM tickect_details WHERE ticketId = ?";

  db.query(checkAvailabilityQuery, [bookingData.ticketId], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Error checking ticket availability",
        error: err.message,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const availableQty = result[0].ticketQty;

    if (availableQty < bookingData.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${availableQty} tickets available`,
      });
    }

    // Insert booking into user_bookings table
    const insertBookingQuery = `INSERT INTO user_bookings 
      (movieId, ticketId, ticketDescription, quantity, price, totalPrice, userEmail, userName) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(
      insertBookingQuery,
      [
        bookingData.movieId,
        bookingData.ticketId,
        bookingData.ticketDescription,
        bookingData.quantity,
        bookingData.price,
        bookingData.totalPrice,
        bookingData.userEmail,
        bookingData.userName,
      ],
      (err, result) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({
            success: false,
            message: "Error creating booking",
            error: err.message,
          });
        }

        // Update ticket quantity in tickect_details table
        const updateTicketQuery =
          "UPDATE tickect_details SET ticketQty = ticketQty - ? WHERE ticketId = ?";

        db.query(
          updateTicketQuery,
          [bookingData.quantity, bookingData.ticketId],
          (err2) => {
            if (err2) {
              console.error("Error updating ticket quantity:", err2);
            }

            res.json({
              success: true,
              message: "Tickets booked successfully!",
              bookingId: result.insertId,
              remainingTickets: availableQty - bookingData.quantity,
            });
          },
        );
      },
    );
  });
};

export const getUserBookings = (req, res) => {
  const userEmail = req.query.userEmail;

  console.log("Fetching bookings for user:", userEmail);

  if (!userEmail) {
    return res.status(400).json({
      success: false,
      message: "User email is required",
    });
  }

  // Query with correct table names: poster_details (not movie_posters)
  const query = `
    SELECT ub.*, 
           COALESCE(pd.posterName, 'Movie Not Found') as movieName,
           pd.posterImage,
           pd.posterDate,
           pd.posterTime
    FROM user_bookings ub
    LEFT JOIN poster_details pd ON ub.movieId = pd.posterId
    WHERE ub.userEmail = ?
    ORDER BY ub.bookingDate DESC
  `;

  db.query(query, [userEmail], (err, results) => {
    if (err) {
      console.error("Database error in getUserBookings:", err);
      return res.status(500).json({
        success: false,
        message: "Error fetching bookings",
        error: err.message,
      });
    }

    console.log(`Found ${results.length} bookings for ${userEmail}`);
    res.json(results);
  });
};

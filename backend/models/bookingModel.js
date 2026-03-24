import db from "../config/db.js";

// CREATE BOOKING
export const CreateBooking = (bookingData, callback) => {
  const sql = `INSERT INTO user_bookings 
    (movieId, ticketId, ticketDescription, quantity, price, totalPrice, userEmail, userName) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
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
    callback,
  );
};

// GET USER BOOKINGS
export const GetUserBookings = (userEmail, callback) => {
  const sql = `
    SELECT ub.*, mp.posterName as movieName 
    FROM user_bookings ub
    INNER JOIN movie_posters mp ON ub.movieId = mp.posterId
    WHERE ub.userEmail = ?
    ORDER BY ub.bookingDate DESC
  `;

  db.query(sql, [userEmail], callback);
};

// UPDATE TICKET QUANTITY
export const UpdateTicketQuantity = (ticketId, quantity, callback) => {
  const sql =
    "UPDATE ticket_details SET ticketQty = ticketQty - ? WHERE ticketId = ?";
  db.query(sql, [quantity, ticketId], callback);
};

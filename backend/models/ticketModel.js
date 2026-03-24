import db from "../config/db.js";

// CREATE
export const createTicket = (ticket, posterId, callback) => {
  const sql =
    "INSERT INTO tickect_details (posterId, ticketDescription, ticketPrice, ticketQty) VALUES (?,?,?,?)";

  db.query(
    sql,
    [posterId, ticket.ticketDescription, ticket.ticketPrice, ticket.ticketQty],
    callback,
  );
};

// VIEW
export const getTicket = (callback) => {
  const sql = `
  SELECT 
    p.posterId,
    p.posterName,
    p.posterDate,
    p.posterTime,
    p.posterImage,
    t.ticketId,
    t.ticketDescription,
    t.ticketPrice,
    t.ticketQty
  FROM poster_details p
  LEFT JOIN tickect_details t
  ON p.posterId = t.posterId
  `;

  db.query(sql, callback);
};

// UPDATE
export const updateTicket = (id, ticket, callback) => {
  const sql =
    "UPDATE tickect_details SET ticketDescription=?, ticketPrice=?, ticketQty=? WHERE ticketId=?";

  db.query(
    sql,
    [ticket.ticketDescription, ticket.ticketPrice, ticket.ticketQty, id],
    callback,
  );
};

// DELETE
export const deleteTicket = (id, callback) => {
  const sql = "DELETE FROM tickect_details WHERE ticketId=?";
  db.query(sql, [id], callback);
};

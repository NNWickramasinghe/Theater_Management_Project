import db from "../config/db.js";

// CREATE
export const createPoster = (poster, callback) => {
  const sql =
    "INSERT INTO poster_details (posterName, posterDate, posterTime, posterImage) VALUES (?,?,?,?)";

  db.query(
    sql,
    [poster.name, poster.date, poster.time, poster.image],
    callback,
  );
};

// VIEW
export const getPoster = (callback) => {
  const sql = "SELECT * FROM poster_details";
  db.query(sql, callback);
};

// UPDATE
export const updatePoster = (id, poster, callback) => {
  const sql =
    "UPDATE poster_details SET posterName=?, posterDate=?, posterTime=?, posterImage=? WHERE posterId=?";

  db.query(
    sql,
    [
      poster.posterName,
      poster.posterDate,
      poster.posterTime,
      poster.posterImage,
      id,
    ],
    callback,
  );
};

// DELETE
export const deletePoster = (id, callback) => {
  const sql = "DELETE FROM poster_details WHERE posterId=?";
  db.query(sql, [id], callback);
};

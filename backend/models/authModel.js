import db from "../config/db.js";

export const createUser = (userData, callback) => {
  const { name, email, password, role = "user" } = userData;

  // Note: In production, you should hash the password
  const query =
    "INSERT INTO user_details (name, email, password, role) VALUES (?, ?, ?, ?)";

  db.query(query, [name, email, password, role], callback);
};

export const findUser = (email, password, callback) => {
  // Note: In production, you should compare hashed passwords
  const query =
    "SELECT id, name, email, role FROM user_details WHERE email = ? AND password = ?";

  db.query(query, [email, password], callback);
};

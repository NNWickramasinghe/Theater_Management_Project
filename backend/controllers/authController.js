import jwt from "jsonwebtoken";
import { createUser, findUser } from "../models/authModel.js";

export const signup = (req, res) => {
  // Set role as "user" for all new signups
  const userData = {
    ...req.body,
    role: "user", // Default role for new users
  };

  createUser(userData, (err, data) => {
    if (err) return res.json("Error");

    res.json({
      message: "User registered successfully",
    });
  });
};

export const login = (req, res) => {
  const { email, password } = req.body;

  findUser(email, password, (err, data) => {
    if (err) return res.json("Error");

    if (data.length > 0) {
      const user = data[0];
      const id = user.id;

      const token = jwt.sign(
        {
          id,
          email: user.email,
          role: user.role,
        },
        "jwtSecretKey",
        { expiresIn: "24h" }, // Extended to 24 hours for better UX
      );

      res.json({
        Login: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
    } else {
      res.json({ Login: false });
    }
  });
};

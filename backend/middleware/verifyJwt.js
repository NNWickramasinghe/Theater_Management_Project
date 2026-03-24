import jwt from "jsonwebtoken";

const verifyJwt = (req, res, next) => {
  const token = req.headers["access-token"];

  if (!token) {
    return res.json("Token required");
  }

  jwt.verify(token, "jwtSecretKey", (err, decoded) => {
    if (err) {
      return res.json("Not Authenticated");
    } else {
      req.userId = decoded.id;
      next();
    }
  });
};

export default verifyJwt;

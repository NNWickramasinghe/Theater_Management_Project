import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", authRoutes);

// serve uploaded images
app.use("/uploads", express.static("uploads"));

app.listen(8081, () => {
  console.log("Server running on port 8081");
});

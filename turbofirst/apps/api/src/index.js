import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origins: "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  console.log("HEALTH endpoint called");
  res.status(200).json({
    success: true,
    message: "health test successfull",
    health: 100,
  });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server started successfully at http://0.0.0.0:5000");
});

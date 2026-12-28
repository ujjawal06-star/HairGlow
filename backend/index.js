import express from "express";
import adminRoute from "./routes/data.route.js";
import "dotenv/config";
import "./db/connect.js";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const port = process.env.PORT || process.env.port || 5000;

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady,
    message: dbReady ? "API and database are running" : "Database not connected",
  });
});

app.use("/admin", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      status: false,
      message: "Database is not connected. Check MONGODB_URI in backend/.env.",
      data: null,
    });
  }
  next();
});

app.use("/admin", adminRoute);

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    data: null,
  });
});

app.listen(port, () => console.log(`Server listening on port ${port}`));

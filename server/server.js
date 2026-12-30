import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import anatomyRoutes from "./routes/AnatomyRoutes.js";
import noteRoutes from "./routes/NotesRoutes.js";
import bodySystemRoutes from "./routes/BodySystemRoutes.js";

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use("/api/anatomy", anatomyRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/body-systems", bodySystemRoutes);

// Test route to check backend and database connection
app.get("/api/health", async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();

    res.json({
      status: "success",
      message: "Study Anatomy backend is running!",
      database: "connected"
    });
  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Database connection is unavailable."
    });
  }
});

// Start server and connect to MongoDB
async function startServer() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing from .env");
    }

    await mongoose.connect(uri, {
      dbName: "study_anatomy",
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB connected successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Study Anatomy backend running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exitCode = 1;
  }
}

startServer();

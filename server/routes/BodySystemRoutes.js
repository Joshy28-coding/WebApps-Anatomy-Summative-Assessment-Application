import express from "express";
import BodySystem from "../models/BodySystem.js";
import "../models/AnatomicalPart.js";

const router = express.Router();

// Retrieve all body systems and their associated anatomical parts.
router.get("/", async (req, res) => {
  try {
    const systems = await BodySystem.find()
      .populate("parts.part");

    res.json({
      status: "success",
      count: systems.length,
      data: systems
    });

  } catch (error) {
    console.error("Unable to retrieve body systems:", error);

    res.status(500).json({
      status: "error",
      message: "Unable to retrieve body systems."
    });
  }
});

export default router;
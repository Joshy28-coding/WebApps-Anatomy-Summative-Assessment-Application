import express from "express";
import AnatomyTopic from "../models/AnatomyTopic.js";

const router = express.Router();

// Retrieve all anatomy topics
router.get("/", async (req, res) => {
  try {
    const topics = await AnatomyTopic.find();

    res.json({
      status: "success",
      data: topics
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

// Create a new anatomy topic
router.post("/", async (req, res) => {
  try {
    const newTopic = await AnatomyTopic.create({
      name: req.body.name,
      category: req.body.category,
      system: req.body.system,
      description: req.body.description,
      facts: req.body.facts
    });

    res.status(201).json({
      status: "success",
      message: "Anatomy topic created successfully.",
      data: newTopic
    });

  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message
    });
  }
});

export default router;
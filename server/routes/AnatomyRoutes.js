import express from "express";
import AnatomyTopic from "../models/AnatomyTopic.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    // Get optional filters from the URL
    const { region, system, category } = req.query;

    // Build the database filter
    const filters = {};

    if (region) filters.region = region;
    if (system) filters.system = system;
    if (category) filters.category = category;

    // Retrieve matching anatomy topics
    const topics = await AnatomyTopic.find(filters);

    res.json({
      status: "success",
      count: topics.length,
      data: topics
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Unable to retrieve anatomy topics."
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
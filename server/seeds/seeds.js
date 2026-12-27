
import mongoose from "mongoose";
import dotenv from "dotenv";

import AnatomicalPart from "../models/AnatomicalPart.js";
import BodySystem from "../models/BodySystem.js";

import anatomicalParts from "./anatomicalParts.js";
import bodySystems from "./bodySystems.js";

dotenv.config();

// Insert or update the anatomy data, then close the database connection even if seeding fails.
async function seedAnatomy() {
  try {
    // Load the connection string from the environment before making database queries.
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "study_anatomy"
    });

    console.log("Connected to MongoDB");

    // SAVING!! Keep saved part documents by name so body-system entries can reference their MongoDB IDs.
    const savedParts = {};

    for (const part of anatomicalParts) {
      // Upsert creates missing parts or updates existing ones, making the seed safe to run repeatedly.
      // findOneAndUpdate() searches using the part name and returns the updated document.
      const savedPart = await AnatomicalPart.findOneAndUpdate(
        { name: part.name },
        part,
        { upsert: true, returnDocument: "after", runValidators: true }
      );

      // Store each saved document using its name as the lookup key.
      savedParts[part.name] = savedPart;
    }

    for (const system of bodySystems) {
      // map() creates a new array by converting each part name into its MongoDB ObjectId reference.
      // The marker position is preserved for displaying the part on the body illustration.
      const linkedParts = system.parts.map((part) => {
        // Check that the referenced anatomical part was saved before trying to link it.
        if (!savedParts[part.partName]) {
          throw new Error(`Anatomical part not found: ${part.partName}`);
        }

        return {
          part: savedParts[part.partName]._id,
          markerPosition: part.markerPosition
        };
      });

      // Upsert each body system using its unique key, creating or updating the document.
      // The spread operator copies the system's properties while replacing parts with the linked references.
      const savedSystem = await BodySystem.findOneAndUpdate(
        { key: system.key },
        { ...system, parts: linkedParts },
        { upsert: true, returnDocument: "after", runValidators: true }
      );

      console.log(`${system.title} saved:`, savedSystem._id);
    }

    // Find the cardiovascular system and retrieve its associated anatomical part documents.
    // populate() replaces the stored ObjectId references in parts.part with the actual documents.
    const populatedSystem = await BodySystem.findOne({
      key: "cardiovascular"
    }).populate("parts.part");

    // Convert the Mongoose document into a plain JavaScript object for easier inspection.
    console.dir(populatedSystem.toObject(), { depth: null });

  } catch (error) {
    // Display any database, validation, or seeding errors.
    console.error("Seeding failed:", error);
  } finally {
    // Always release the database connection so the script can exit cleanly.
    await mongoose.disconnect();
  }
}

// Start the seeding process.
seedAnatomy();

import mongoose from "mongoose";

const bodySystemSchema = new mongoose.Schema({

  key: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  title: {
    type: String,
    required: true,
    trim: true
  },

  image: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true,
    trim: true
  },

  facts: [{
    type: String,
    trim: true
  }],

  parts: [{
    part: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AnatomicalPart",
      required: true
    },

    markerPosition: {
      top: {
        type: String,
        required: true
      },
      left: {
        type: String,
        required: true
      }
    }
  }]

}, { timestamps: true });

const BodySystem = mongoose.model(
  "BodySystem",
  bodySystemSchema
);

export default BodySystem;

import mongoose from "mongoose";

const anatomicalPartSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  region: {
    type: String,
    required: true,
    trim: true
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

  reference: [{
    type: String,
    required: false
  }]

}, { timestamps: true });

const AnatomicalPart = mongoose.model(
  "AnatomicalPart",
  anatomicalPartSchema
);

export default AnatomicalPart;

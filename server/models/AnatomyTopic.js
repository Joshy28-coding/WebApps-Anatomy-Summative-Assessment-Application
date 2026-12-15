
import mongoose from "mongoose";

const anatomyTopicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  category: {
    type: String,
    required: true,
    enum: ["Organ", "Body System"]
  },

  system: {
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
  }]

}, { timestamps: true });

const AnatomyTopic = mongoose.model("AnatomyTopic", anatomyTopicSchema);

export default AnatomyTopic;
    
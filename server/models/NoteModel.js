import mongoose from "mongoose";

const noteModelSchema = new mongoose.Schema({
  heading: {
    type: String,
    required: true,
    trim: true
  },

  linkPage: {
    enum: [],
    required: true,
  },

  description: {
    type: String,
    required: true,
    trim: true
  }

}, { timestamps: true });

const NoteModel = mongoose.model("NoteModel", noteModelSchema);

export default NoteModel;
    
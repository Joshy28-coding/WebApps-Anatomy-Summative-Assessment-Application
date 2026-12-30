import mongoose from "mongoose";

const noteModelSchema = new mongoose.Schema({
    heading: {
        type: String,
        required: true,
        trim: true
    },

    linkPage: {
        type: String,
        trim: true
    },

    linkedPartId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AnatomicalPart"
    },

    description: {
        type: String,
        required: true,
        trim: true
    }

}, { timestamps: true });

const NoteModel = mongoose.model("NoteModel", noteModelSchema);

export default NoteModel; 
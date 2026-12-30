import express from "express";
import NoteModel from "../models/NoteModel.js"; // Import schema model

const router = express.Router();

// Read
router.get('/', async (req, res) => {
    try {
        // Get notes from database
        const notes = await NoteModel.find({});
        res.status(200).json(notes);
    } catch (error) {
        console.error("Retrieve notes failed:", error);
        
        res.status(500).json({
            status: "error",
            message: "Unable to retrieve notes."        
        });
    }
});

// Create
router.post('/', async (req, res) => {
    try {
        // Create a new note based on schema model in NoteModel.js
        const noteData = {
            heading: req.body.heading,
            description: req.body.description
        };

        if (req.body.linkedPartId !== undefined) {
            noteData.linkedPartId = req.body.linkedPartId;
        }
        if (req.body.linkPage !== undefined) {
            noteData.linkPage = req.body.linkPage;
        }

        const newNote = await NoteModel.create(noteData);
        res.status(201).json(newNote);
    } catch (error) {
    console.error("Create note failed:", error);

        res.status(400).json({
            status: "error",
            message: error.message
        });
    }
});

// update
router.patch('/:id', async (req, res) => {
    try {
        const noteUpdates = {
            heading: req.body.heading,
            description: req.body.description
        };

        if (req.body.linkedPartId !== undefined) {
            noteUpdates.linkedPartId = req.body.linkedPartId || null;
        }
        if (req.body.linkPage !== undefined) {
            noteUpdates.linkPage = req.body.linkPage;
        }

        const updatedNote = await NoteModel.findByIdAndUpdate(
            req.params.id,
            noteUpdates,
            { new: true, runValidators: true }
        );
        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found."
            });
        }

        res.status(200).json(updatedNote);

    } catch (error) {
        console.error("Update note failed:", error);

        res.status(400).json({
            status: "error",
            message: error.message
        });
    }
});

// delete
router.delete('/:id', async (req, res) => {
    try {
        const deletedNote = await NoteModel.findByIdAndDelete(
            req.params.id
        );

        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found."
            });
        }

        res.status(200).json({
            message: "Note deleted successfully."
        });

    } catch (error) {
        console.error("Delete note failed:", error);

        res.status(400).json({
            status: "error",
            message: error.message
        });
    }
});

export default router;
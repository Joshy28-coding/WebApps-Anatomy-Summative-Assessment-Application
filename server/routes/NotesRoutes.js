import express from "express";
import NoteModel from "../models/NoteModel.js"; // Import schema model

const router = express.Router();

// Read
router.get('/', async (req, res) => {
    try {
        // Get notes from database
        const getNotes = NoteModel.find({});
        res.status(200).json(getNotes)
    } catch (error) {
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
        const newNote = await NoteModel.create({
            heading: req.body.heading,
            linkPage: req.body.linkPage,
            description: req.body.description
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

// Update
router.patch('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const updateNote = await NoteModel.findByIdAndUpdate(
            id, 
            req.body,
            { new: true, runValidators: true } // Run requirements
        );

        if (!product) {
            return res.status(404).json({message: "Note not found"});
        }

        const updatedNote = await NoteModel.findById(id);
        res.status(200).json(updatedNote);

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

// Delete
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const updateNote = await NoteModel.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({message: "Note not found"});
        }

        res.status(200).json({message: "Note deleted successfully"});

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

export default router
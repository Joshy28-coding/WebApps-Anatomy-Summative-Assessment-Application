import express from "express";
import NoteModel from "../models/NoteModel.js"; // Import schema model

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        // Get notes from database
        const getNotes = NoteModel.find();
        res.json({
            status: "success",
            count: getNotes.length,
            data: getNotes
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Unable to retrieve notes."        
        });
    }
});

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

// INCOMPLETE FOR NOW
router.patch('/:id', async (req, res) => {
    try {
        const id = req.params.id
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

export default router
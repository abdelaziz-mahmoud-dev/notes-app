const Note = require('../models/Note');

// @desc    Get user's notes
// @route   GET /api/notes
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new note
// @route   POST /api/notes
const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            res.status(400).json({ message: 'Please add a title and content' });
            return;
        }

        const note = await Note.create({
            title,
            content,
            user: req.user,
        });

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
const updateNote = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user,
        });

        if (!note) {
            res.status(404).json({ message: 'Note not found' });
            return;
        }

        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user,
        });

        if (!note) {
            res.status(404).json({ message: 'Note not found' });
            return;
        }

        await Note.deleteOne({
            _id: req.params.id,
            user: req.user,
        });

        res.status(200).json({
            id: req.params.id,
            message: 'Note removed',
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
};
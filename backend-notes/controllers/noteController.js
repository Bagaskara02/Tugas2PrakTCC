const NoteModel = require('../models/noteModels.js');

const getNotes = async (req, res) => {
    try {
        const notes = await NoteModel.findAll();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getNoteById = async (req, res) => {
    try {
        const note = await NoteModel.findById(req.params.id);
        
        if (note) {
            res.status(200).json(note);
        } else {
            res.status(404).json({ message: "Catatan tidak ditemukan" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createNote = async (req, res) => {
    try {
        await NoteModel.create(req.body);
        res.status(201).json({ message: "Catatan berhasil ditambahkan" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateNote = async (req, res) => {
    try {
        await NoteModel.updateById(req.params.id, req.body);
        res.status(200).json({ message: "Catatan berhasil diperbarui" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        await NoteModel.deleteById(req.params.id);
        res.status(200).json({ message: "Catatan berhasil dihapus" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};
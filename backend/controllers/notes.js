"use strict";

const db = require("../db");

async function getAllNotes(req, res) {
  try {
    const notes = await db.getAllNotes();
    return res.status(200).json({
      data: { notes },
      error: null,
    });
  } catch (e) {
    return res.status(500).json({
      data: null,
      error: { message: e.message },
    });
  }
}

async function getNote(req, res) {
  try {
    const { id } = req.params;
    const note = await db.getNote(id);
    if (!note) {
      return res.status(404).json({
        data: null,
        error: { message: `Note with id ${id} not found.` },
      });
    }
    return res.status(200).json({
      data: { note },
      error: null,
    });
  } catch (e) {
    return res.status(500).json({
      data: null,
      error: { message: e.message },
    });
  }
}

async function addNote(req, res) {
  try {
    const { content } = req.body || {};
    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        data: null,
        error: { message: "Note content is required." },
      });
    }
    const note = await db.addNote(content.trim());
    if (!note) {
      return res.status(404).json({
        data: null,
        error: { message: "Insert note failed." },
      });
    }
    return res.status(200).json({
      data: { note },
      error: null,
    });
  } catch (e) {
    return res.status(500).json({
      data: null,
      error: { message: e.message },
    });
  }
}

async function editNote(req, res) {
  try {
    const { id } = req.params;
    const { content } = req.body || {};
    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        data: null,
        error: { message: "Note content is required." },
      });
    }
    const note = await db.editNote(id, content.trim());
    if (!note) {
      return res.status(404).json({
        data: null,
        error: { message: `Update note with id ${id} failed.` },
      });
    }
    return res.status(200).json({
      data: { note },
      error: null,
    });
  } catch (e) {
    return res.status(500).json({
      data: null,
      error: { message: e.message },
    });
  }
}

async function removeNote(req, res) {
  try {
    const { id } = req.params;
    const note = await db.removeNote(id);
    if (!note) {
      return res.status(404).json({
        data: null,
        error: { message: `Delete note with id ${id} failed.` },
      });
    }
    return res.status(200).json({
      data: { note },
      error: null,
    });
  } catch (e) {
    return res.status(500).json({
      data: null,
      error: { message: e.message },
    });
  }
}

module.exports = {
  getAllNotes,
  getNote,
  addNote,
  editNote,
  removeNote,
};

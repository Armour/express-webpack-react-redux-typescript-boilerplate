"use strict";

const express = require("express");
const {
  getAllNotes,
  getNote,
  addNote,
  editNote,
  removeNote,
} = require("../controllers/notes");

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNote);
router.post("/", addNote);
router.put("/:id", editNote);
router.delete("/:id", removeNote);

module.exports = router;

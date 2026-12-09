"use strict";

const { Pool } = require("pg");

const usePostgres = Boolean(process.env.DATABASE_URL || process.env.PGHOST);

let pool = null;

if (usePostgres) {
  pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.DATABASE_URL.includes("localhost")
          ? false
          : { rejectUnauthorized: false },
      })
    : new Pool();
}

// In-memory fallback seeded with backend/sql/data.sql for zero-config dev, tests, and serverless demos
let nextId = 3;
let memoryNotes = [
  { id: 1, content: "note data 1" },
  { id: 2, content: "note data 2" },
];

function resetMemoryStore() {
  nextId = 3;
  memoryNotes = [
    { id: 1, content: "note data 1" },
    { id: 2, content: "note data 2" },
  ];
}

async function getAllNotes() {
  if (pool) {
    const { rows } = await pool.query("SELECT * FROM notes ORDER BY id", []);
    return rows;
  }
  return [...memoryNotes].sort((a, b) => a.id - b.id);
}

async function getNote(id) {
  const numId = Number(id);
  if (Number.isNaN(numId)) return null;
  if (pool) {
    const { rows } = await pool.query("SELECT * FROM notes WHERE id = $1", [numId]);
    return rows[0] || null;
  }
  return memoryNotes.find((n) => n.id === numId) || null;
}

async function addNote(content) {
  if (pool) {
    const { rows } = await pool.query(
      "INSERT INTO notes(content) VALUES($1) RETURNING *",
      [content]
    );
    return rows[0] || null;
  }
  const note = { id: nextId++, content };
  memoryNotes.push(note);
  return note;
}

async function editNote(id, content) {
  const numId = Number(id);
  if (Number.isNaN(numId)) return null;
  if (pool) {
    const { rows } = await pool.query(
      "UPDATE notes SET content = $1 WHERE id = $2 RETURNING *",
      [content, numId]
    );
    return rows[0] || null;
  }
  const note = memoryNotes.find((n) => n.id === numId);
  if (!note) return null;
  note.content = content;
  return note;
}

async function removeNote(id) {
  const numId = Number(id);
  if (Number.isNaN(numId)) return null;
  if (pool) {
    const { rows } = await pool.query(
      "DELETE FROM notes WHERE id = $1 RETURNING *",
      [numId]
    );
    return rows[0] || null;
  }
  const idx = memoryNotes.findIndex((n) => n.id === numId);
  if (idx === -1) return null;
  const [removed] = memoryNotes.splice(idx, 1);
  return removed;
}

module.exports = {
  usePostgres,
  pool,
  getAllNotes,
  getNote,
  addNote,
  editNote,
  removeNote,
  resetMemoryStore,
};

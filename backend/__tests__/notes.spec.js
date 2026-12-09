"use strict";

process.env.NODE_ENV = "test";

const request = require("supertest");
const app = require("../server");
const db = require("../db");

describe("Notes API (/api/v1/notes)", () => {
  beforeEach(() => {
    db.resetMemoryStore();
  });

  test("GET /api/v1/notes returns seeded notes", async () => {
    const res = await request(app).get("/api/v1/notes");
    expect(res.status).toBe(200);
    expect(res.body.error).toBeNull();
    expect(res.body.data.notes).toHaveLength(2);
    expect(res.body.data.notes[0]).toEqual({ id: 1, content: "note data 1" });
  });

  test("GET /api/v1/notes/:id returns a single note or 404", async () => {
    const ok = await request(app).get("/api/v1/notes/1");
    expect(ok.status).toBe(200);
    expect(ok.body.data.note).toEqual({ id: 1, content: "note data 1" });

    const missing = await request(app).get("/api/v1/notes/999");
    expect(missing.status).toBe(404);
    expect(missing.body.error.message).toMatch(/not found/i);
  });

  test("POST /api/v1/notes creates a note and validates empty content", async () => {
    const bad = await request(app).post("/api/v1/notes").send({ content: "   " });
    expect(bad.status).toBe(400);

    const created = await request(app)
      .post("/api/v1/notes")
      .send({ content: "new note" });
    expect(created.status).toBe(200);
    expect(created.body.data.note).toEqual({ id: 3, content: "new note" });
  });

  test("PUT /api/v1/notes/:id updates a note", async () => {
    const updated = await request(app)
      .put("/api/v1/notes/1")
      .send({ content: "updated note 1" });
    expect(updated.status).toBe(200);
    expect(updated.body.data.note).toEqual({ id: 1, content: "updated note 1" });
  });

  test("DELETE /api/v1/notes/:id removes a note", async () => {
    const removed = await request(app).delete("/api/v1/notes/2");
    expect(removed.status).toBe(200);
    expect(removed.body.data.note).toEqual({ id: 2, content: "note data 2" });

    const list = await request(app).get("/api/v1/notes");
    expect(list.body.data.notes).toHaveLength(1);
  });
});

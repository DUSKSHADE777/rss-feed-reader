import express from "express";
import { pool } from "./db";


const app = express();
const PORT = 3001;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/db-test", async (_req, res) => {
  try {
    const result = await pool.query("select now()");
    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "db failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
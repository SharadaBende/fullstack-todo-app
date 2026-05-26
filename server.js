const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DB_FILE = "db.json";

// helpers
const readDB = () => JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

// GET all tasks
app.get("/tasks", (req, res) => {
  const db = readDB();
  res.json(db.tasks);
});

// CREATE task
app.post("/tasks", (req, res) => {
  const db = readDB();

  const newTask = {
    id: Date.now(),
    text: req.body.text,
    done: false
  };

  db.tasks.push(newTask);
  writeDB(db);

  res.json(newTask);
});

// UPDATE task (toggle done)
app.patch("/tasks/:id", (req, res) => {
  const db = readDB();

  const id = Number(req.params.id);

  db.tasks = db.tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );

  writeDB(db);

  res.json({ success: true });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const db = readDB();

  const id = Number(req.params.id);

  db.tasks = db.tasks.filter(task => task.id !== id);

  writeDB(db);

  res.json({ success: true });
});

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running`);
});
import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

let users = []; // In-memory storage
let idCounter = 1;

// CREATE
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }
  const newUser = { id: idCounter++, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// READ
app.get("/api/users", (req, res) => {
  res.json(users);
});

// UPDATE
app.put("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = name;
  user.email = email;

  res.json(user);
});

// DELETE
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.json({ message: "User deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
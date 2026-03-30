require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ENV
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL;

// Connect MongoDB
mongoose.connect(DB_URL)
  .then(() => console.log("Connected MongoDB"))
  .catch(err => console.log("DB Error:", err));

// Model
const Todo = mongoose.model("Todo", {
  title: String
});

// API
app.get('/todos', async (req, res) => {
  const data = await Todo.find();
  res.json(data);
});

app.post('/todos', async (req, res) => {
  const todo = new Todo({ title: req.body.title });
  await todo.save();
  res.json(todo);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

// About
app.get('/about', (req, res) => {
  res.send(`
    <h1>Thông tin sinh viên</h1>
    <p>Họ tên: ĐẶNG MINH TƯ</p>
    <p>MSSV: 2251220262</p>
    <p>Lớp: 22CT3</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
app.get('/', (req, res) => {
  res.send("Server is running!");
});
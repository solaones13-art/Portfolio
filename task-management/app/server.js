const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let tasks = []; // In-memory storage

// CREATE
app.post('/tasks', (req, res) => {
  const task = { id: Date.now(), ...req.body };
  tasks.push(task);
  res.json(task);
});

// READ
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// UPDATE
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.map(t => t.id == id ? { ...t, ...req.body } : t);
  res.json({ message: 'Task updated' });
});

// DELETE
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.json({ message: 'Task deleted' });
});

app.listen(4000, () => console.log('Server running on http://localhost:4000'));

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();

const Task = require('./models/Task');
const app  = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error(err));

// GET all tasks — with 2 second delay to test loading spinner
app.get('/api/tasks', async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 2000)); // simulate slow API
  const tasks = await Task.find();
  res.json(tasks);
});

// POST add task
app.post('/api/tasks', async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.status(201).json(task);
});

// PATCH move task to new status
app.patch('/api/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(task);
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(process.env.PORT, () =>
  console.log('Server on port ' + process.env.PORT));
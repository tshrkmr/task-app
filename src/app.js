const path = require('node:path');
const express = require('express');

const MAX_TITLE_LENGTH = 100;

// Each call gets its own in-memory store, so restarting the app resets the data.
function createApp() {
  const app = express();
  const tasks = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/api/tasks', (req, res) => {
    res.json(tasks);
  });

  app.post('/api/tasks', (req, res) => {
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    if (title.length > MAX_TITLE_LENGTH) {
      return res.status(400).json({ error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer` });
    }
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    res.status(201).json(task);
  });

  app.patch('/api/tasks/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    if (typeof req.body?.done !== 'boolean') {
      return res.status(400).json({ error: 'done must be true or false' });
    }
    task.done = req.body.done;
    res.json(task);
  });

  return app;
}

module.exports = { createApp };

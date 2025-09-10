const express = require('express');
const { randomUUID } = require('crypto');
const cors = require('cors');

const app = express();
const PORT = 3000;

const tasks = [];

const allowedStatus = ['To Do', 'In Progress', 'Completed'];

app.use(cors());
app.use(express.json());





const validateTask = (req, res, next) => {
  const { title, description, status } = req.body;
  
  if (req.method === 'POST' && (!title || typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }
  
  if (title && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }
  
  if (description && typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }
  
  if (status && !allowedStatus.includes(status)) {
    return res.status(400).json({ 
      error: `Invalid status. Allowed values are: ${allowedStatus.join(', ')}` 
    });
  }
  
  next();
};


const findTaskById = (id) => tasks.find(t => t.id === id);
const findTaskIndexById = (id) => tasks.findIndex(t => t.id === id);



app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Task Manager API!' });
});

app.get('/tasks', (req, res) => {
  const { status, q, sort } = req.query;
  let result = [...tasks];


  if (status && allowedStatus.includes(status)) {
    result = result.filter(task => task.status === status);
  }

  if (q) {
    const searchTerm = q.toLowerCase();
    result = result.filter(task =>
      task.title.toLowerCase().includes(searchTerm) ||
      task.description.toLowerCase().includes(searchTerm)
    );
  }


  if (sort === 'title' || sort === 'status') {
    result.sort((a, b) => a[sort].localeCompare(b[sort]));
  }

  res.json(result);
});


app.post('/tasks', validateTask, (req, res) => {
  const { title, description = '', status = 'To Do' } = req.body;

  const newTask = {
    id: randomUUID(),
    title: title.trim(),
    description: description.trim(),
    status
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});



app.get('/tasks/:id', (req, res) => {
  const task = findTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  res.json(task);
});



app.put('/tasks/:id', validateTask, (req, res) => {
  const taskIndex = findTaskIndexById(req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, description, status } = req.body;

  if (!title && !description && !status) {
    return res.status(400).json({ error: 'Nothing to update. Provide title, description, or status.' });
  }

  if (title) tasks[taskIndex].title = title.trim();
  if (description !== undefined) tasks[taskIndex].description = description.trim();
  if (status) tasks[taskIndex].status = status;

  res.json(tasks[taskIndex]);
});

app.delete('/tasks/:id', (req, res) => {
  const taskIndex = findTaskIndexById(req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const removed = tasks.splice(taskIndex, 1)[0];
  res.json({ message: 'Task deleted successfully', task: removed });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.use('/:any', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Task Manager API is listening on port ${PORT}`);
});
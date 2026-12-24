const express = require('express');
const db = require('./db');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Student Academic Task Manager API is running!');
});

// Task routes
const taskRoutes = require('./routes/tasks');
app.use('/api/tasks', taskRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
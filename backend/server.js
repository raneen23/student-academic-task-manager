const express = require('express');

const app = express();
const PORT = 5000;

// Allow the server to receive JSON data
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Student Academic Task Manager API is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
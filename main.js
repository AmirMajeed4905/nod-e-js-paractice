// Importing the Express module
const express = require('express');

// Create an instance of an Express app
const app = express();

// Set a port for the app to listen on
const port = 3000;

// Middleware to handle JSON requests
app.use(express.json());

// Define a route for the home page
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Define a route to serve some JSON data
app.get('/api/data', (req, res) => {
  res.json({ message: 'This is some JSON data!', status: 'success' });
});

// POST route example (for receiving data)
app.post('/api/data', (req, res) => {
  const { name, age } = req.body;  // Extract data from the request body
  res.json({ message: `Hello, ${name}! You are ${age} years old.` });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

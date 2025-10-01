// app.js
const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: false }));

// serve your HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// handle form POST
app.post('/submit', (req, res) => {
  const { username, password } = req.body;
  res.send(`Username: ${username}, Password: ${password}`);
});

app.listen(5000, () => console.log('Server running at http://localhost:5000'));

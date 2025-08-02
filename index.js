// index.js

const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// CORS allow kar raha hai frontend se access ke liye
app.use(cors());

// Dummy API route
app.get('/api/user', (req, res) => {
  res.json({
    name: 'John Doe',
    referralCode: 'johndoe2025',
    donationRaised: 5000
  });
});

// Server start
app.listen(port, () => {
  console.log(`✅ Server started at http://localhost:${port}`);
});

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes (Placeholder for now)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/curriculum', require('./routes/curriculum'));
app.use('/api/user', require('./routes/user'));

app.get('/', (req, res) => {
  res.json({
    status: "online",
    message: "AI Curriculum Architect API is running smoothly",
    version: "1.0.0",
    endpoints: ["/api/auth", "/api/curriculum", "/api/user"]
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

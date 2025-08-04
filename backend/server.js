const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 5000;

// Enable CORS for React frontend at localhost
app.use(cors());
app.use(express.json());

// MongoDB connection string (replace with your own credentials)
const mongoURI = "mongodb+srv://sarmisarmitha265:Sarmitha%400303@cluster0.rk5d6mx.mongodb.net/uLearn_01?retryWrites=true&w=majority&appName=Cluster0";

// Connect to MongoDB Atlas
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Define a flexible schema to store question documents
const questionSchema = new mongoose.Schema({}, { strict: false });
const Question = mongoose.model('Question', questionSchema);

// Root route to check server status
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// API endpoint to fetch questions with optional filters: subject, year, and type
app.get('/api/questions', async (req, res) => {
  try {
    const { subject, year, type } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (year) filter.year = year;
    if (type) filter.type = type;

    const questions = await Question.find(filter);
    res.json(questions);
  } catch (error) {
    console.error("Error fetching questions:", error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🌐 Server running at http://localhost:${port}`);
});

const mongoose = require('mongoose');
const fs = require('fs');
const Question = require('./models/insertQuestion.js'); // Make sure this is correct

// ✅ Connect without deprecated options
mongoose.connect('mongodb+srv://sarmisarmitha265:Sarmitha%400303@cluster0.rk5d6mx.mongodb.net/uLearn_01?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');

    // ✅ Load JSON data
    const data = JSON.parse(fs.readFileSync('./data/biologyQuestions.json', 'utf8'));

    // ✅ Format according to schema
    const formattedQuestions = data.map(q => ({
      subject: 'Biology',
      year: '2011',   // use string if schema expects string
      type: 'MCQ',
      question: q.question,
      options: q.options,
      answer: q.answer,
    }));

    // ✅ Insert into MongoDB
    return Question.insertMany(formattedQuestions);
  })
  .then(() => {
    console.log('🎉 Questions inserted successfully!');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('❌ Error inserting questions:', err);
    mongoose.disconnect();
  });

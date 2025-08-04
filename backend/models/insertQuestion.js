// backend/models/insertQuestion.js
import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  id: Number,
  question: String,
  options: [String],
  answer: Number,
  type: String,
  year: String,
  subject: String,
});

const Question = mongoose.model('Question', questionSchema);

export async function findQuestions(filter) {
  return Question.find(filter).exec();
}

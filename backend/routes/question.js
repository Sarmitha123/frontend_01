import express from 'express';
import { findQuestions } from '../models/insertQuestion.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let {  type, year, subject } = req.query;

    // Default to year "2011" if year is missing or 'null'
    if (!year || year === 'null') {
      year = '2011';
    }

    const filter = {};
    if (type) filter.type = type;
    if (year) filter.year = year;
    if (subject) filter.subject = subject;
    

    const questions = await findQuestions(filter);

    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

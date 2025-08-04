const fs = require('fs');
const { MongoClient } = require('mongodb');

const url = 'mongodb+srv://sarmisarmitha265:Sarmitha%400303@cluster0.rk5d6mx.mongodb.net/uLearn_01?retryWrites=true&w=majority&appName=Cluster0';
const dbName = 'uLearn_01';
const collectionName = 'questions';


async function importQuestions() {
  const client = new MongoClient(url);

  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Read your JSON file
    const data = JSON.parse(fs.readFileSync('./data/biologyQuestions.json', 'utf8'));

    console.log('Loaded JSON keys:', Object.keys(data));

    const questionsToInsert = [];

    // The keys are question types directly, not years
    for (const typeKey in data) {
      let type = '';

      if (typeKey === 'multiple_choice_questions') type = 'mcq';
      else if (typeKey === 'descriptive_questions') type = 'structured';
      else if (typeKey === 'essay_questions') type = 'essay';
      else {
        console.log(`Skipping unknown question type key: ${typeKey}`);
        continue;
      }

      const questionsArr = data[typeKey];
      console.log(`Found ${questionsArr.length} questions of type: ${type}`);

      questionsArr.forEach((q) => {
        questionsToInsert.push({
          ...q,
          type,
          year: q.year || '2011',  // if year info inside question, else null
        });
      });
    }

    console.log(`Total questions prepared to insert: ${questionsToInsert.length}`);

    if (questionsToInsert.length === 0) {
      console.log('No questions found to insert. Check your JSON structure.');
      return;
    }

    await collection.deleteMany({});
    const result = await collection.insertMany(questionsToInsert);
    console.log(`Inserted ${result.insertedCount} questions.`);
  } catch (error) {
    console.error('Error importing questions:', error);
  } finally {
    await client.close();
  }
}

importQuestions();

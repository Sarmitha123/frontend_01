const { MongoClient } = require('mongodb');

const url = 'mongodb+srv://sarmisarmitha265:Sarmitha%400303@cluster0.rk5d6mx.mongodb.net/uLearn_01?retryWrites=true&w=majority&appName=Cluster0';
const dbName = 'uLearn_01';

async function addSubject() {
  const client = new MongoClient(url);

  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('questions');

    const result = await collection.updateMany(
      { $or: [{ subject: { $exists: false } }, { subject: null }] },
      { $set: { subject: "Biology" } }
    );

    console.log(`Updated ${result.modifiedCount} documents.`);
  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

addSubject();

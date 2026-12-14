const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const client = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');

app.get('/', async (req, res) => {
  try {
    const counter = await client.db('nodeapp').collection('visits').findOneAndUpdate(
      { _id: 'home' },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: 'after' }
    );
    res.send(`<h1>Node.js App - Evana Joseph 2547225</h1><p>MongoDB connected successfully</p><p>Visits: ${counter.count}</p>`);
  } catch (err) {
    res.status(500).send('Database not connected');
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));

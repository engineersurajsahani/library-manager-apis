const mongoose = require('mongoose');

mongoose.connect(
  'mongodb+srv://flavourstreet242_db_user:6DzL0iaN9LyXjnoO@cluster0.dqrpuqd.mongodb.net/?appName=Cluster0'
);

const db = mongoose.connection;

db.on('connected', () => {
  console.log('Connected to MongoDB successfully...');
});

db.on('error', () => {
  console.log('Error connecting to MongoDB...');
});

module.exports = db;


const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error('MONGO_URI not found in .env file');
  }

  await mongoose.connect(mongoURI);

  console.log('MongoDB Atlas connected successfully');
};

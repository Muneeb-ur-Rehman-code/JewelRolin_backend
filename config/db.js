// backend/config/db.js
const mongoose = require("mongoose");
require("dotenv").config();

const connectdb = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jewelrolin";
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully:", uri);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectdb;

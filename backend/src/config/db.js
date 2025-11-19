const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/finance-tracker";

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, {
      // options (newer mongoose versions don't require these)
    });

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;

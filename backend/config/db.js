const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
console.log(mongoUri);

    if (!mongoUri) {
      console.error(
        "MongoDB connection error: MONGO_URI env var is missing/empty (check your backend/.env file)."
      );
      process.exit(1);
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;


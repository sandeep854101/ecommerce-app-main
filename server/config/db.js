import mongoose from "mongoose";
import colors from "colors";

const connectDb = async () => {
  try {
    const mongoUrl = process.env.MONGODB_URL || process.env.DB_URI;
    if (!mongoUrl) {
      throw new Error(
        "Missing MongoDB connection string. Set MONGODB_URL or DB_URI in server/.env."
      );
    }

    const conn = await mongoose.connect(mongoUrl);
    console.log(
      `connected to mongodb database ${conn.connection.host}`.bgMagenta.white
    );
  } catch (error) {
    console.log(`mongodb connection error ${error}`.bgRed.white);
  }
};

export default connectDb;

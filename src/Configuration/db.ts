import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const DB_URI = process.env.MONGO_URI || '';
const connectDB =  async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }

}
export default connectDB;
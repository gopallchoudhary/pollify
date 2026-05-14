import mongoose from "mongoose";


async function connectDB() {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI!);
        console.log(`MongoDB Connected: ${connection.connection.host}`);
        return true
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error}`);
        process.exit(1);
    }
}


export default connectDB;
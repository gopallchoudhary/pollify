import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    // create schema - clerkId, email, fistName, lastName, avatar
    clerkId: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: false,
    }, 
    avatar: {
        type: String,
        required: false,
    },
}, {
    timestamps: true,
});

export default mongoose.model('User', userSchema);
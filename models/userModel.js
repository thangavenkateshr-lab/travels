import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, 'Please enter your name'],
        trim : true
    },
    email : {
        type : String,
        required : [true, 'Please enter your email'],
        trim : true
    },
    password : {
        type : String,
        required : [true, 'Please enter your password'],
        trim : true,
        min : [6, 'Password must be at least 6 characters long']
    },
    createdAt : {
        type : Date
    }
}, {timestamps : true});

const userModel = mongoose.models.User || mongoose.model('User', userSchema);

export default userModel;
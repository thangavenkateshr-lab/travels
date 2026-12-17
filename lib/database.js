import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error("MongoDB URI is missing");
}
const connectDataBase = async() => {
    try {
        await mongoose.connect(MONGODB_URI);
    }
    catch(error){
        console.log(error);
    }
}

export default connectDataBase;
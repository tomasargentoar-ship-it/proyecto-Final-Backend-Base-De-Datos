import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017")

export const Connection = async () => {

    try{

        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017")
        
        console.log("Connected to MongoDB");
        
    }

    catch(error){

        console.error("Error connecting to MongoDB:", error);

    }
}
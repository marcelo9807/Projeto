import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado ao MongoDB")
    }catch (error)
    {
        console.log("Erro ao conectaro ao mongo db",error)
    }
}

export default connectDB;

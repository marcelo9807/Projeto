import mongoose from "mongoose";

const UsersBD = new mongoose.Schema({
    nome:{
        type: String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    senha:{
        type:String,
        required:true
    }
});

const product = new mongoose.Schema({
    nome:{
        type:String,
        required: true
    }
    
})

export default mongoose.model("Usuarios",UsersBD);
import jwt from "jsonwebtoken";
import { version } from "mongoose";
import UsersDB from "./controllers.js";


function verifytoken (req,res,next){
    const authHeader = req.headers["authorization"];
    const token = authHeader  && authHeader.split(" ")[1];
    if(!token){
        return res.json({error:"acesso negado: token nao fornecido"});
    }
    try{
        const decode = jwt.verify(token,"teste123");
        req.user = decode;
        next();
    }
    catch(error){ 
        res.json({error:"token invalido ou experiado" });
    }
}
export default verifytoken;

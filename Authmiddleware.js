import jwt from "jsonwebtoken"

 const SECRET = "9807";


const verifyToken = (req, res, next)=>{
    const tokenHeader = req.headers["authorization"];
    const token = tokenHeader &&  tokenHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            statusCode: 401,
            message:"Não autorizado",
        })
    }
    try{
        const decode = jwt.verify(token,SECRET);
        req.user = decode
        next();
    }catch(error){
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Token náo valido"
        })
    }
}

export default verifyToken;

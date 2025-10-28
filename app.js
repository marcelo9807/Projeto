import express from "express";
import connectDB from "./server.js";
import UsersDB from "./controllers.js";
import bcrypt, { hash } from "bcryptjs";
import jwt from 'jsonwebtoken'
import verifyToken from './Authmiddleware.js'





const app = express();

const PORT = 3000;
app.use(express.json());
app.use(express.static("public")); 

connectDB();





app.get("/", (req,res)=>{
    res.send('Servidor funcionando')
})

app.post("/Inserir", async(req,res) => {
    const {nome,email,senha} = req.body;
    const saltRound = 10;


    try{
        const hash  = await bcrypt.hash(senha,saltRound)
        const usuario = await UsersDB.create({ nome,email, senha: hash})
        res.json(usuario);
    } catch (error){
        res.json({error: error.message})
    }
});

app.get("/Ver",verifyToken, async (req,res) => {
    try{
        const verUsuarios = await UsersDB.find();
        res.json({
            message: "usuarios encontrados",
            user: req.user,
            data:verUsuarios
        });
    } catch(error){
        res.json({error: error.message})
    }
 });   
app.put("/atualizar/:id", async(req,res) =>{
    try{
        const atualizarUser = await UsersDB.findByIdAndUpdate(req.params.id,
             req.body, 
             {new: true})
        res.json(atualizarUser)
    } catch(error){
        res.json({error: error.message})
    }
});

app.delete("/deletar/:id", async(req,res) => {
    try{
        const deletarUser = await UsersDB.findByIdAndDelete(req.params.id,);
        res.json(deletarUser);
    }catch(error){
        res.json({
            error:error.message
        })
    }

});

app.post("/login", async (req, res) => {
  const { email, senha } = req.body;

  try {

    const user = await UsersDB.findOne({ email });
    const senhacorreta = await bcrypt.compare(senha, user.senha);
    if(!senhacorreta ){
        return res.json({ message: "email ou senha incorreta" })
    }
    
    const token = jwt.sign({ Useremail: user.email} , "9807",{
        expiresIn:"1h"
    })
    res.json({ message: "Login bem-sucedido", user, token });
    
  } catch (error) {
    res.json({ message: "Erro no servidor", error });
  }
});

app.listen(PORT,() => console.log(`servidor ouvindo na porta ${PORT}`))


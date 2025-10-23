import express from "express";
import connectDB from "./server.js";
import UsersDB from "./controllers.js";
import bcrypt from "bcryptjs";




const app = express();

const PORT = 3000;
app.use (express.json());
connectDB();





app.get("/", (req,res)=>{
    res.send('Servidor funcionando')
})

app.post("/Inserir", async(req,res) => {
    const {email,senha} = req.body;
    const saltRound = 10;


    try{
        const hash  = await bcrypt.hash(senha,saltRound)
        const usuario = await UsersDB.create({ nome,email, senha: hash})
        res.json(usuario);
    } catch (error){
        res.json({error: error.message})
    }
});

app.get("/Ver", async (req,res) => {
    try{
        const verUsuarios = await UsersDB.find();
        res.json(verUsuarios);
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

    if (!user || user.senha !== senha) {
      return res.json({ message: "Email ou senha incorretos" });
    }

    res.json({ message: "Login bem-sucedido", user });
  } catch (error) {
    res.json({ message: "Erro no servidor", error });
  }
});

app.listen(PORT,() => console.log(`servidor ouvindo na porta ${PORT}`))
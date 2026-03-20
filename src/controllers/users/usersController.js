import { insertUser } from "../../models/usersModels/usersModels.js";

export function usersController(req, res) {
  res.send('respond with a resource');
}

export function findUsersById(req, res){
  const { id } = req.params;

  if(Number(id) === 1){
    res.status(200)
    res.json({
      id: id,
      name: "Wesley"
    })
  }else{
    res.status(404)
    res.json({
      msg: "Usuário não encontrado"
    })
  }
}

export function registerUser(req, res){
  const { nome, nascimento } = req.body;
  if(nome && nascimento){
    const timestamp = new Date(nascimento).toLocaleString('pt-BR');
    const temp = insertUser(nome, timestamp);
    res.send("OK");
  }
}
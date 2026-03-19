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
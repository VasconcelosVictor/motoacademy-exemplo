const { Router } = require('express');
const router = Router();
const userController = require("../controllers/userController");

router.get("/users", (req, res) =>{
    // Lista todos os Usuários no Banco
    const listaUser = userController.listUsers();
    listaUser.then(users => res.status(200).json(users)).catch(error => res.status(400).json(error.message));
});

router.post("/users", (req, res) =>{
    const newUser = req.body;
    // passa o User do Body pra funcao cadastrar no Banco
    const user = userController.cadastrarUsers(newUser);
    user.then(userCriado => res.status(201).json(userCriado)).catch(error => res.status(400).json(error.message));  

})

router.put("/users/:userId", (req, res) => {
    const userId = req.params.userId;
    const user = req.body;
    const userAtualizado = userController.atualziarUsers(user, userId);
    userAtualizado.then(user => res.status(200).json(user)).catch(error => res.status(400).json(error.message))
});

router.delete("/users/:userId", (req, res) =>{
    const userId = req.params.userId;
    const userDeletado = userController.deletarUsers(userId);
    userDeletado.then(user => res.status(200).json(user)).catch(error => res.status(400).json(error.message)
    )
});
module.exports = router;



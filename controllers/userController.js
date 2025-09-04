const userModel = require("../model/userModel");

class UserController {
    listUsers(){
        return userModel.listar();
    };
    cadastrarUsers(newUser){
        return userModel.criar(newUser);
    };
    atualziarUsers(newUser, id){
        return userModel.atualizar(newUser, id);
    };
    deletarUsers(id){
        return userModel.deletar(id);
    }
    
}

module.exports = new UserController();
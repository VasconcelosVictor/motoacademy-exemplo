const conexao = require('../database/conexao');

class UserModel{
    listar(){
        const sql = `SELECT * FROM user`;
        return new Promise((resolve, reject) =>{
            // comando sql, paramentros, callback
            conexao.query(sql, {}, (error, resposta) =>{
                if(error){
                    console.log(error.message);
                    reject(error);
                };
                resolve(resposta);
            });
        });
    };
    criar(newUser){
        const sql = `INSERT INTO user set ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, newUser ,(error, resposta) =>{
                if (error){
                    console.log(error.message);
                    reject(error);
                }
                resolve(resposta);
            })

        });
    };
    atualizar(newUser, id){
        const sql = `UPDATE user SET ? WHERE id = ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, [newUser, id], (error, resposta) =>{
                if(error){
                    console.log(error.message)
                    reject(error);
                }
                resolve(resposta);
            });
        });
    }
    deletar(id){
        const sql = `DELETE FROM user WHERE id = ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, id, (error, resposta) =>{
                if(error){
                    console.log(error);
                    reject(error);
                }
                resolve(resposta);
            });
        });
    }
}


module.exports = new UserModel();
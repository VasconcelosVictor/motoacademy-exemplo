class Tabela {
    init(conexao){
        this.conexao = conexao;
        this.criarTabelaUser();
    };

    criarTabelaUser(){
        const sql = `
        CREATE TABLE IF NOT EXISTS user(
            id int not null auto_increment primary key,
            nome varchar(80)
        );
        `

        this.conexao.query(sql, (error) =>{
            if(error){
                console.log("Erro ao Criar tabela");
                console.log(error.message);
                return;
            }
            console.log("Tabela user Criada com sucesso!!");
        });
    };
}

module.exports = new Tabela();
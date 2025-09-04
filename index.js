const express = require('express');
const {error} = require('console');
const app = express();
const port = 3000;
const router = require("./routes/index");
const conexao = require("./database/conexao");
const tabelas = require("./database/tabelas");

router(app, express);
tabelas.init(conexao);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})

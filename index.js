const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const users = [
  {"id": 1, "nome":"Edgar"},
  {"id": 2, "nome": "Jane"}
]

app.get('/users', (req, res) => {
  res.status(200).json(users);
})

app.post('/users', (req, res) => {
  const {nome} = req.body;
  const id =  users[users.length - 1].id +1;
  users.push({id, nome})
  res.status(201).json(users);
})

app.put('/users/:userId/', (req, res) => {
  const userId = req.params.userId;
  const {nome} = req.body;
  const user = users.find((user) => user.id == parseInt(userId));
  user.nome = "Alberto Silva"
  res.status(200).json(users);
});


app.delete("/users/:userId", (req, res) =>{
  const userId = req.params.userId;
  const index = users.findIndex((user) => user.id == parseInt(userId));
  users.splice(index,1);
  res.status(200).json(users)

});










app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})

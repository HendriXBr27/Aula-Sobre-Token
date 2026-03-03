// npm init -y
//Manda a pasta do git pra ca
// npm install jsonwebtoken
// git add .
//

const jwt = require("jsonwebtoken");

const SECRET_KEY = "minha_chave_BoB_EsponjA";

const usuario = {
    id: 123,
    nome: "Henrique",
    perfil: "Admin"
};

const token = jwt.sign(usuario, SECRET_KEY,{
    expiresIn: "1h"
});

console.log("Token gerado: ");
console.log(token);
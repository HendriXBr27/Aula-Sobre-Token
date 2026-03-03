const jwt = require("jsonwebtoken");

const SECRET_KEY = "minha_chave_BoB_EsponjA";

const usuario = {
    id: 123,
    nome: "Henrique",
    perfil: "Administrador"
};

const token = jwt.sign(usuario, SECRET_KEY,{
    expiresIn: "1h"
});

console.log("Token gerado.");
console.log(Token);
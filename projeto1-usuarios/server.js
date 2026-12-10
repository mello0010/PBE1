const express = require('express');
const fs = require('fs');


const app = express();


app.get('/usuarios', (req, res) => {
    try {
        const dados = fs.readFileSync('usuarios.json', 'utf8');
        const usuarios = JSON.parse(dados);


        res.status(200).json(usuarios);


    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler arquivo'
        });
    }
});


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
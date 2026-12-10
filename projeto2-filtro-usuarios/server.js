const express = require('express');
const fs = require('fs');


const app = express();


app.get('/usuarios', (req, res) => {
    try {
        const dados = fs.readFileSync('usuarios.json', 'utf8');
        const usuarios = JSON.parse(dados);


        const nome = req.query.nome;


        const resultado = usuarios.filter(usuario =>
            usuario.nome.toLowerCase().includes(nome ? nome.toLowerCase() : '')
        );


        res.status(200).json(resultado);


    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler arquivo'
        });
    }
});


app.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});
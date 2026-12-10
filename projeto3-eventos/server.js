const express = require('express');
const fs = require('fs');


const app = express();


app.get('/eventos', (req, res) => {
    try {
        const dados = fs.readFileSync('eventos.json', 'utf8');
        const eventos = JSON.parse(dados);


        const data = req.query.data;


        const resultado = eventos.filter(evento =>
            !data || evento.data === data
        );


        res.status(200).json(resultado);


    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler arquivo'
        });
    }
});


app.listen(3002, () => {
    console.log('Servidor rodando na porta 3002');
});
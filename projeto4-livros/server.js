const express = require('express');
const fs = require('fs');


const app = express();


app.get('/livros', (req, res) => {
    try {
        const dados = fs.readFileSync('livros.json', 'utf8');
        const livros = JSON.parse(dados);


        const titulo = req.query.titulo;
        const autor = req.query.autor;
        const ano = req.query.ano;


        const resultado = livros.filter(livro => {
            const verificaTitulo = !titulo ||
                livro.titulo.toLowerCase().includes(titulo.toLowerCase());


            const verificaAutor = !autor ||
                livro.autor.toLowerCase().includes(autor.toLowerCase());


            const verificaAno = !ano ||
                livro.ano >= Number(ano);


            return verificaTitulo && verificaAutor && verificaAno;
        });


        res.status(200).json(resultado);


    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler arquivo'
        });
    }
});


app.listen(3003, () => {
    console.log('Servidor rodando na porta 3003');
});
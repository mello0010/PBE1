const express = require('express');
const fs = require('fs');

const app = express();

app.get('/produtos/:pagina', (req, res) => {
    try {
        const dados = fs.readFileSync('produtos.json', 'utf8');
        const produtos = JSON.parse(dados);

        const pagina = Number(req.params.pagina)

        if (![1, 2, 3].includes(pagina)) {
            return res.status(404).json({
                mensagem: 'Página não encontrada'
            });
        }

        const inicio = (pagina - 1) * 10;
        const fim = inicio + 10;

        const resultado = produtos.slice(inicio, fim);

        if (resultado.length === 0) {
            return res.status(404).json({
                mensagem: 'Página não encontrada'
            });
        }

        res.status(200).json(resultado);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler arquivo'
        });
    }
});

app.listen(3004, () => {
    console.log('Servidor rodando na porta 3004');
});
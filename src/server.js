require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const conectarBanco = require('./database');
const filmesRoutes = require('./routes/filmes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Minha Lista de Filmes funcionando.' });
});

app.use('/filmes', filmesRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// Tratamento de erros. O Express 5 envia para cá os erros que acontecem dentro das rotas.
app.use((erro, req, res, next) => {
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map((item) =>
      item.name === 'CastError' ? `O campo ${item.path} tem um valor inválido.` : item.message
    );
    return res.status(400).json({ erro: mensagens.join(' ') });
  }

  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'O corpo da requisição não é um JSON válido.' });
  }

  console.error(erro);
  res.status(500).json({ erro: 'Erro interno no servidor.' });
});

async function iniciarServidor() {
  await conectarBanco();
  app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
  });
}

iniciarServidor();

const express = require('express');
const mongoose = require('mongoose');
const Filme = require('../models/Filme');

const router = express.Router();

// Pega do corpo da requisição apenas os campos que pertencem ao filme
function pegarDadosDoFilme(body = {}) {
  const { titulo, ano, diretor, genero, status, nota, poster } = body;
  return { titulo, ano, diretor, genero, status, nota, poster };
}

// Responde com erro 400 se o id da URL não estiver no formato do MongoDB
function verificarId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ erro: 'Id inválido.' });
  }
  next();
}

// Listar todos os filmes, do mais recente para o mais antigo
router.get('/', async (req, res) => {
  const filmes = await Filme.find().sort({ createdAt: -1 });
  res.json(filmes);
});

// Buscar um filme pelo id
router.get('/:id', verificarId, async (req, res) => {
  const filme = await Filme.findById(req.params.id);
  if (!filme) {
    return res.status(404).json({ erro: 'Filme não encontrado.' });
  }
  res.json(filme);
});

// Cadastrar um filme
router.post('/', async (req, res) => {
  const filme = await Filme.create(pegarDadosDoFilme(req.body));
  res.status(201).json(filme);
});

// Editar um filme
router.put('/:id', verificarId, async (req, res) => {
  const filme = await Filme.findById(req.params.id);
  if (!filme) {
    return res.status(404).json({ erro: 'Filme não encontrado.' });
  }
  filme.set(pegarDadosDoFilme(req.body));
  await filme.save();
  res.json(filme);
});

// Excluir um filme
router.delete('/:id', verificarId, async (req, res) => {
  const filme = await Filme.findByIdAndDelete(req.params.id);
  if (!filme) {
    return res.status(404).json({ erro: 'Filme não encontrado.' });
  }
  res.json({ mensagem: 'Filme excluído com sucesso.' });
});

module.exports = router;

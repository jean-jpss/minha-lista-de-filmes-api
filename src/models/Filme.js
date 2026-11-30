const mongoose = require('mongoose');

const filmeSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título é obrigatório.'],
      trim: true,
      maxlength: [100, 'O título deve ter no máximo 100 caracteres.'],
    },
    ano: {
      type: Number,
      required: [true, 'O ano é obrigatório.'],
      min: [1888, 'O ano deve ser 1888 ou posterior.'],
      max: [2100, 'O ano deve ser 2100 ou anterior.'],
      validate: {
        validator: Number.isInteger,
        message: 'O ano deve ser um número inteiro.',
      },
    },
    diretor: {
      type: String,
      trim: true,
      default: '',
    },
    genero: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: ['Quero ver', 'Assistido'],
        message: 'O status deve ser "Quero ver" ou "Assistido".',
      },
      default: 'Quero ver',
    },
    nota: {
      type: Number,
      min: [0, 'A nota deve ser de 0 a 10.'],
      max: [10, 'A nota deve ser de 0 a 10.'],
      default: null,
      validate: {
        // A nota é opcional: aceita vazio (null) ou um número inteiro
        validator: (valor) => valor === null || Number.isInteger(valor),
        message: 'A nota deve ser um número inteiro.',
      },
    },
    poster: {
      type: String,
      trim: true,
      default: '',
      validate: {
        // O pôster é opcional: aceita texto vazio ou um link http/https
        validator: (valor) => valor === '' || /^https?:\/\/\S+$/.test(valor),
        message: 'O link do pôster deve começar com http:// ou https://.',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Filme', filmeSchema);

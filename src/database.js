const mongoose = require('mongoose');

async function conectarBanco() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('A variável MONGODB_URI não foi definida. Crie o arquivo .env a partir do .env.example.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('Conectado ao MongoDB.');
  } catch (erro) {
    console.error('Não foi possível conectar ao MongoDB:', erro.message);
    process.exit(1);
  }
}

module.exports = conectarBanco;

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env'), quiet: true });
const { Client } = require('pg');

// A conexão é configurada pelas variáveis PGHOST, PGPORT, PGUSER, PGPASSWORD e PGDATABASE
// (lidas pelo próprio pg). Veja server/.env.example.
const client = new Client();

client.connect()
  .then(() => console.log('Conectado ao banco de dados'))
  .catch(err => console.error('Erro ao conectar ao banco de dados', err));

module.exports = client;

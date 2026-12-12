import path from 'path';
import dotenv from 'dotenv';
import { Client } from 'pg';

dotenv.config({ path: path.join(__dirname, '..', '..', '.env'), quiet: true });

// A conexão é configurada pelas variáveis PGHOST, PGPORT, PGUSER, PGPASSWORD e PGDATABASE
// (lidas pelo próprio pg). Veja server/.env.example.
const client = new Client();

client.connect()
    .then(() => console.log('Conectado ao banco de dados'))
    .catch(err => console.error('Erro ao conectar ao banco de dados', err));

export default client;

// Di dalam file db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: '127.0.0.1', // Gunakan IP eksplisit
  database: 'toko_online',
  password: '737', // Ganti dengan password Anda
  port: 5432, // Ganti dengan port Anda
});

module.exports = pool;
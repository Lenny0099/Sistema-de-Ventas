const { Pool } = require('pg');
require('dotenv').config(); // Esto lee tu archivo .env

// Creamos la conexión (Pool) con los datos del .env
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

// Probamos la conexión apenas arranque
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error conectando a PostgreSQL:', err.stack);
  } else {
    console.log('✅ Conectado exitosamente a PostgreSQL');
  }
});

module.exports = pool;
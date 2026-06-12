const pool = require('./db');
const bcrypt = require('bcrypt');

async function inicializarBaseDeDatos() {
  try {
    // 1. Crear la tabla de usuarios si no existe
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        rol VARCHAR(50) DEFAULT 'ADMIN'
      );
    `);
    console.log("✅ Tabla 'usuarios' lista.");

    // 2. Encriptar la contraseña '123456'
    const passwordEncriptada = await bcrypt.hash('123456', 10);

    // 3. Insertar el usuario administrador (evitando duplicados)
    await pool.query(`
      INSERT INTO usuarios (email, password, rol) 
      VALUES ($1, $2, $3) 
      ON CONFLICT (email) DO NOTHING;
    `, ['admin@empresa.com', passwordEncriptada, 'ADMIN']);
    
    console.log("✅ Usuario administrador creado (admin@empresa.com / 123456).");
    console.log("¡Todo listo! Ya puedes presionar Ctrl+C para salir de aquí.");
    
    process.exit(); // Cierra el script
  } catch (error) {
    console.error("❌ Error al inicializar:", error);
    process.exit(1);
  }
}

inicializarBaseDeDatos();
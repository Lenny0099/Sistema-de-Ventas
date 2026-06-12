const pool = require('./db');

async function inicializarProductos() {
  try {
    // 1. Crear la tabla de productos
    await pool.query(`
      CREATE TABLE IF NOT EXISTS productos (
        id SERIAL PRIMARY KEY,
        codigo VARCHAR(50) UNIQUE NOT NULL,
        nombre VARCHAR(150) NOT NULL,
        precio DECIMAL(10, 2) NOT NULL,
        stock INTEGER NOT NULL
      );
    `);
    console.log("✅ Tabla 'productos' creada.");

    // 2. Insertar productos de prueba (evitando duplicados por el código)
    await pool.query(`
      INSERT INTO productos (codigo, nombre, precio, stock) 
      VALUES 
        ('001', 'Teclado Mecánico RGB', 45.00, 10),
        ('002', 'Mouse Inalámbrico', 25.50, 15),
        ('003', 'Monitor 24 pulgadas', 150.00, 5),
        ('004', 'Cable HDMI 2m', 8.00, 50)
      ON CONFLICT (codigo) DO NOTHING;
    `);
    
    console.log("✅ Productos de prueba insertados exitosamente.");
    console.log("Ya puedes presionar Ctrl+C para salir de aquí.");
    
    process.exit();
  } catch (error) {
    console.error("❌ Error al crear productos:", error);
    process.exit(1);
  }
}

inicializarProductos();
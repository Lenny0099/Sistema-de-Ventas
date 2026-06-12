const pool = require('./db');

async function crearTablasVentas() {
  try {
    // 1. Tabla de Ventas (El encabezado)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS ventas (
        id SERIAL PRIMARY KEY,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        total DECIMAL(10, 2) NOT NULL,
        usuario_id INTEGER REFERENCES usuarios(id) -- Para saber quién vendió
      );
    `);

    // 2. Tabla de Detalles (Los productos de cada venta)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS detalle_ventas (
        id SERIAL PRIMARY KEY,
        venta_id INTEGER REFERENCES ventas(id) ON DELETE CASCADE,
        producto_id INTEGER REFERENCES productos(id),
        cantidad INTEGER NOT NULL,
        precio_unitario DECIMAL(10, 2) NOT NULL
      );
    `);

    console.log("✅ Tablas de Ventas y Detalles creadas correctamente.");
    process.exit();
  } catch (error) {
    console.error("❌ Error al crear tablas:", error);
    process.exit(1);
  }
}

crearTablasVentas();
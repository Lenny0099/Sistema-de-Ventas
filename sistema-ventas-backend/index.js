const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');
const bcrypt = require('bcrypt');

const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json()); 

const PORT = process.env.PORT || 3000;

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡El servidor del Sistema de Ventas está vivo! 🚀');
});

// ==========================================
// 1. AUTENTICACIÓN
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const resultado = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    
    if (resultado.rows.length === 0) {
      return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
    }

    const usuario = resultado.rows[0];
    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
    }

    res.json({
      mensaje: "Login exitoso",
      token: "jwt_token_simulado_" + usuario.id,
      usuario: { id: usuario.id, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});

// ==========================================
// 2. PRODUCTOS (CATÁLOGO e INVENTARIO)
// ==========================================

// Obtener todos los productos
app.get('/api/productos', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM productos ORDER BY nombre ASC');
    res.json(resultado.rows);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ mensaje: "Error al obtener productos" });
  }
});

// Crear nuevo producto
app.post('/api/productos', async (req, res) => {
  try {
    const { codigo, nombre, precio, stock } = req.body;
    const resultado = await pool.query(
      'INSERT INTO productos (codigo, nombre, precio, stock) VALUES ($1, $2, $3, $4) RETURNING *',
      [codigo, nombre, precio, stock]
    );
    res.json({ mensaje: "Producto guardado", producto: resultado.rows[0] });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ mensaje: "El código de producto ya existe" });
    }
    res.status(500).json({ mensaje: "Error al guardar producto" });
  }
});

// ==========================================
// 3. SISTEMA DE VENTAS (TRANSACCIONES)
// ==========================================
app.post('/api/ventas', async (req, res) => {
  const cliente = await pool.connect();
  try {
    const { productos, total, usuario_id } = req.body;
    await cliente.query('BEGIN');

    // 1. Insertar Venta
    const ventaRes = await cliente.query(
      'INSERT INTO ventas (total, usuario_id) VALUES ($1, $2) RETURNING id',
      [total, usuario_id || null]
    );
    const ventaId = ventaRes.rows[0].id;

    // 2. Insertar Detalles y Actualizar Stock
    for (let item of productos) {
      await cliente.query(
        'INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)',
        [ventaId, item.id, item.cantidad, item.precio]
      );

      await cliente.query(
        'UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [item.cantidad, item.id]
      );
    }

    await cliente.query('COMMIT');
    res.json({ mensaje: "Venta procesada con éxito", ventaId });
  } catch (error) {
    await cliente.query('ROLLBACK');
    console.error("Error en venta:", error);
    res.status(500).json({ mensaje: "No se pudo completar la venta" });
  } finally {
    cliente.release();
  }
});

// ==========================================
// 4. REPORTES Y DASHBOARD (ESTADÍSTICAS)
// ==========================================

// Estadísticas para las tarjetas del Dashboard
app.get('/api/reportes/dashboard-stats', async (req, res) => {
  try {
    // Ventas de hoy (PostgreSQL usa CURRENT_DATE)
    const ventasHoy = await pool.query(
      "SELECT COALESCE(SUM(total), 0) as total_hoy FROM ventas WHERE DATE(fecha) = CURRENT_DATE"
    );

    // Total de productos en inventario
    const totalProds = await pool.query("SELECT COUNT(*) as total FROM productos");

    // Productos con poco stock (Alerta <= 5)
    const stockBajo = await pool.query("SELECT COUNT(*) as alertas FROM productos WHERE stock <= 5");

    res.json({
      ventasHoy: ventasHoy.rows[0].total_hoy,
      totalProductos: totalProds.rows[0].total,
      stockBajo: stockBajo.rows[0].alertas
    });
  } catch (error) {
    console.error("Error en dashboard-stats:", error);
    res.status(500).json({ mensaje: "Error al obtener estadísticas" });
  }
});

// Reporte de ventas filtrado por rango de fechas
app.get('/api/reportes/ventas-rango', async (req, res) => {
  try {
    const { inicio, fin } = req.query;
    // Si no se envían fechas, este query fallaría, por eso usamos parámetros $1 y $2
    const query = `
      SELECT v.id, v.fecha, v.total, 
      (SELECT SUM(cantidad) FROM detalle_ventas WHERE venta_id = v.id) as items
      FROM ventas v 
      WHERE DATE(v.fecha) BETWEEN $1 AND $2
      ORDER BY v.fecha DESC
    `;
    const resultado = await pool.query(query, [inicio, fin]);
    res.json(resultado.rows);
  } catch (error) {
    console.error("Error en reporte-rango:", error);
    res.status(500).json({ mensaje: "Error al filtrar reporte" });
  }
});

// Reporte general de todas las ventas
app.get('/api/reportes/ventas', async (req, res) => {
  try {
    const query = `
      SELECT v.id, v.fecha, v.total, 
      (SELECT SUM(cantidad) FROM detalle_ventas WHERE venta_id = v.id) as total_items
      FROM ventas v 
      ORDER BY v.fecha DESC
    `;
    const resultado = await pool.query(query);
    res.json(resultado.rows);
  } catch (error) {
    console.error("Error en reporte general:", error);
    res.status(500).json({ mensaje: "Error al generar el reporte" });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
  **********************************************
  🚀 Servidor corriendo con éxito
  🔗 URL: http://localhost:${PORT}
  📁 Endpoints: /api/productos, /api/ventas, /api/reportes
  **********************************************
  `);
});
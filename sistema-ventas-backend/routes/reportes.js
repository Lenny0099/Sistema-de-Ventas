const express = require('express');
const router = express.Router();
const db = require('../db'); // Tu conexión a MySQL

router.get('/dashboard-stats', (req, res) => {
  // Consulta 1: Ventas de HOY
  const sqlVentasHoy = `
    SELECT SUM(total) as total_hoy 
    FROM ventas 
    WHERE DATE(fecha) = CURDATE()`;

  // Consulta 2: Conteo de productos total
  const sqlTotalProductos = `SELECT COUNT(*) as total FROM productos`;

  // Consulta 3: Productos con stock bajo (menor o igual a 5)
  const sqlStockBajo = `SELECT COUNT(*) as alertas FROM productos WHERE stock <= 5`;

  // Añadir a backend/routes/reportes.js
router.get('/ventas-rango', (req, res) => {
  const { inicio, fin } = req.query; // Recibimos fechas desde el frontend

  const sql = `
    SELECT 
      v.id, 
      v.fecha, 
      v.total, 
      (SELECT COUNT(*) FROM detalle_ventas WHERE venta_id = v.id) as items
    FROM ventas v
    WHERE DATE(v.fecha) BETWEEN ? AND ?
    ORDER BY v.fecha DESC
  `;

  db.query(sql, [inicio, fin], (err, resultados) => {
    if (err) return res.status(500).json(err);
    res.json(resultados);
  });
});

  // Ejecutamos todo en una promesa para que el frontend reciba un solo objeto
  db.query(sqlVentasHoy, (err, resVentas) => {
    if (err) return res.status(500).json(err);

    db.query(sqlTotalProductos, (err, resProds) => {
      db.query(sqlStockBajo, (err, resAlertas) => {
        res.json({
          ventasHoy: resVentas[0].total_hoy || 0,
          totalProductos: resProds[0].total,
          stockBajo: resAlertas[0].alertas
        });
      });
    });
  });
});

module.exports = router;
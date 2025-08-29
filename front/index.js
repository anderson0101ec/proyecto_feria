const express = require('express');
const router = express.Router();
const mysql = require('mysql2/promise');

// Configura tu conexión
const pool = mysql.createPool({
  host: 'localhost',
  user: 'tu_usuario',
  password: 'tu_password',
  database: 'tu_base_de_datos',
});

// Consulta 1
router.get('/api/artesanos-mas-ventas', async (req, res) => {
  const [rows] = await pool.query(`
    SELECT 
      a.id_artesano,
      a.nombre,
      SUM(dv.cantidad) AS total_vendidos
    FROM 
      detalle_venta dv
    JOIN 
      artesano a ON dv.id_artesano = a.id_artesano
    GROUP BY 
      a.id_artesano, a.nombre
    ORDER BY 
      total_vendidos DESC;
  `);
  res.json(rows);
});

// Consulta 2
router.get('/api/productos-promedio-vendidos', async (req, res) => {
  const [rows] = await pool.query(`
    SELECT 
      p.id_producto,
      p.nombre_producto,
      AVG(dv.cantidad) AS promedio_vendido
    FROM 
      detalle_venta dv
    JOIN 
      producto p ON dv.id_producto = p.id_producto
    GROUP BY 
      p.id_producto, p.nombre_producto;
  `);
  res.json(rows);
});

// Consulta 3
router.get('/api/ventas-mayores-al-promedio', async (req, res) => {
  const [rows] = await pool.query(`
    SELECT 
      v.id_venta,
      v.fecha,
      v.total
    FROM venta v 
    WHERE v.total > (
      SELECT AVG(v2.total)
      FROM venta v2 
      WHERE DATE_FORMAT(v2.fecha, '%Y-%m') = DATE_FORMAT(v.fecha, '%Y-%m')
    );
  `);
  res.json(rows);
});

module.exports = router;

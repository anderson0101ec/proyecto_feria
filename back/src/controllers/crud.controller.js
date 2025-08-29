import pool from "../config/conexion_DB.js";

// Buscar artesanos por nombre o producto
export const buscarArtesano = async (req, res) => {
  try {
    const { termino } = req.query;
    const [rows] = await pool.query(
      `SELECT a.id_artesano, a.nombre, p.nombre_producto 
       FROM detalle_venta dv
       JOIN artesano a ON dv.id_artesano = a.id_artesano
       JOIN producto p ON dv.id_producto = p.id_producto
       WHERE a.nombre LIKE ? OR p.nombre_producto LIKE ?`,
      [`%${termino}%`, `%${termino}%`]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Artesanos que más han vendido
export const artesanosTop = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT a.nombre, SUM(dv.cantidad) AS total_vendidos
     FROM detalle_venta dv
     JOIN artesano a ON dv.id_artesano = a.id_artesano
     GROUP BY a.id_artesano, a.nombre
     ORDER BY total_vendidos DESC`
  );
  res.json(rows);
};

// Promedio de ventas por producto
export const promedioPorProducto = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.nombre_producto, AVG(dv.cantidad) AS promedio_vendido
     FROM detalle_venta dv
     JOIN producto p ON dv.id_producto = p.id_producto
     GROUP BY p.id_producto, p.nombre_producto`
  );
  res.json(rows);
};

// Días con ventas superiores al promedio mensual
export const ventasSuperiores = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT v.id_venta, v.fecha, v.total
     FROM venta v
     WHERE v.total > (
       SELECT AVG(v2.total)
       FROM venta v2
       WHERE DATE_FORMAT(v2.fecha, '%Y-%m') = DATE_FORMAT(v.fecha, '%Y-%m')
     )`
  );
  res.json(rows);
};

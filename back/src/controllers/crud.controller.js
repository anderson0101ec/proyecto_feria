const db = require('../config/conexion_DB.js');

class curdController {

// Buscar artesanos por nombre o producto
async buscarArtesano() {
  try {
    const [resultados] = await db.query(
      `SELECT 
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
    total_vendidos DESC;`,

    );
    return resultados ;
  } catch (error) {
      throw error;
  }
};

// Artesanos que más han vendido
async artesanosTop() {
  try {
    const [resultados] = await db.query(
    `SELECT a.nombre, SUM(dv.cantidad) AS total_vendidos
     FROM detalle_venta dv
     JOIN artesano a ON dv.id_artesano = a.id_artesano
     GROUP BY a.id_artesano, a.nombre
     ORDER BY total_vendidos DESC`
  );
  return resultados ;
  } catch (error) {
      throw error;
  }
};

// Promedio de ventas por producto
async promedioPorProducto() {
  try {
    const [resultados] = await db.query(
    `SELECT p.nombre_producto, AVG(dv.cantidad) AS promedio_vendido
     FROM detalle_venta dv
     JOIN producto p ON dv.id_producto = p.id_producto
     GROUP BY p.id_producto, p.nombre_producto`
  );
return resultados ;
  } catch (error) {
      throw error;
  }
};

// Días con ventas superiores al promedio mensual
async ventasSuperiores(){
    try {
    const [resultados] = await db.query(
    `SELECT v.id_venta, v.fecha, v.total
     FROM venta v
     WHERE v.total > (
       SELECT AVG(v2.total)
       FROM venta v2
       WHERE DATE_FORMAT(v2.fecha, '%Y-%m') = DATE_FORMAT(v.fecha, '%Y-%m')
     )`
  );
return resultados ;
  } catch (error) {
      throw error;
  }
}};

module.exports = new curdController;
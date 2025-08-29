CREATE DATABASE venta_artesano;
USE venta_artesano;

CREATE TABLE Artesano(
id_artesano INT PRIMARY KEY AUTO_INCREMENT,
nombre Varchar(100),
telefono varchar(20)

);
select * from Artesano;

CREATE TABLE Producto(
id_producto INT PRIMARY KEY AUTO_INCREMENT,
nombre_producto varchar(100),
precio decimal(10,2),
descripcion TEXT
);
drop table Producto;
Select * from producto;

CREATE TABLE Venta(
id_venta INT PRIMARY KEY AUTO_INCREMENT,
fecha date,
total decimal(10,2)

);
drop table detalle_venta;
CREATE TABLE detalle_venta(
id_detalle INT PRIMARY KEY AUTO_INCREMENT,
id_venta INT,
id_producto INT,
id_artesano INT,
cantidad INT,
subtotal DECIMAL(10,2),
CONSTRAINT FK_VENTA FOREIGN KEY (id_venta) REFERENCES Venta(id_venta),
CONSTRAINT FK_PRODUCTO FOREIGN KEY (id_producto) REFERENCES Producto(id_producto),
CONSTRAINT FK_ARTESANO FOREIGN KEY (id_artesano) REFERENCES Artesano(id_artesano)
);
select * from detalle_venta;

INSERT INTO Producto (nombre_producto, precio, descripcion) VALUES
('Collar de macramé', 45.00, 'Hecho a mano con hilo de algodón'),
('Bolso tejido', 60.50, 'Amplia variedad de colores y echo con materiales reciclados'),
('Pulsera tradicionales', 25.10, 'Colores artesanales y materiales reciclados'),
('Taza pintada', 35.75, 'Cerámica pintada a mano'),
('Mochola', 30.00, 'Hecho a mano tegida con Iraca');

INSERT INTO Artesano(nombre,telefono) VALUES
('Carlos', '3001234567'),
('Ana', '3109876543'),
('Valentina','3176256280'),
('Luis', '3157891234');


INSERT INTO Venta (fecha, total) VALUES
('2025-08-01', 150.00),
('2025-08-03', 220.00),
('2025-08-07', 80.00),
('2025-08-12', 300.00),
('2025-08-18', 175.50),
('2025-08-20', 95.75),
('2025-08-24', 180.00),
('2025-08-26', 230.00);

INSERT INTO Detalle_Venta (id_venta, id_producto, id_artesano, cantidad, subtotal) VALUES
(1, 1, 1, 2, 90.00),
(1, 2, 2, 1, 25.50),
(2, 3, 3, 2, 71.50),
(3, 1, 1, 1, 45.00),
(3, 2, 2, 2, 51.00),
(4, 2, 2, 3, 76.50),
(5, 3, 3, 2, 71.50),
(5, 1, 1, 1, 45.00),
(6, 2, 2, 1, 25.50),
(7, 2, 2, 2, 51.00),
(7, 3, 3, 1, 35.75),
(8, 1, 1, 1, 45.00),
(8, 3, 3, 2, 71.50);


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


SELECT 
    v.id_venta,
    v.fecha,
    v.total
FROM venta v WHERE v.total > (
SELECT AVG(v2.total)FROM venta v2 WHERE 
            DATE_FORMAT(v2.fecha, '%Y-%m') = DATE_FORMAT(v.fecha, '%Y-%m')
    );




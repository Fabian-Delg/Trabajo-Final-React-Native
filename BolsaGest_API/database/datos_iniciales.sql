
USE BolsaGest;

INSERT INTO usuarios (nombre, email, password, rol) VALUES
('Admin', 'admin@correo.com', '$2b$10$g8lvnV9OGS69sATiR4.TguJyJ4Ee7MfhxAGtUrBiPZ7IvrXqbjeVm', 'admin'),
('Usuario', 'usuario@correo.com', '$2b$10$g8lvnV9OGS69sATiR4.TguJyJ4Ee7MfhxAGtUrBiPZ7IvrXqbjeVm', 'usuario');

-- Contraseña: 123456
-- Ya viene encriptada con bcrypt

INSERT INTO insumos (nombre, cantidad_disponible, unidad_medida) VALUES
('Resina plastica', 500, 'kg'),
('Tinta para impresion', 50, 'litros'),
('Rollo de polietileno', 200, 'metros'),
('Pigmento color', 80, 'kg'),
('Aditivo biodegradable', 120, 'litros');

INSERT INTO productos (nombre, precio, cantidad_disponible) VALUES
('Bolsa 20x30', 150, 0),
('Bolsa 30x40', 220, 0),
('Bolsa biodegradable', 300, 0),
('Bolsa reforzada', 280, 0),
('Bolsa industrial', 400, 0);

-- Registrar producciones
INSERT INTO produccion (id_producto, cantidad_producida, fecha) VALUES
(1, 50, '2026-12-01'),
(2, 30, '2026-12-02'),
(3, 10, '2026-12-03'),
(4, 25, '2026-12-04'),
(5, 15, '2026-12-05');

-- Relacionar cada producción con sus insumos
INSERT INTO produccion_insumos (id_produccion, id_insumo, cantidad_usada) VALUES
(1, 1, 50),
(2, 1, 30),
(3, 2, 10),
(4, 3, 25),
(5, 4, 15);
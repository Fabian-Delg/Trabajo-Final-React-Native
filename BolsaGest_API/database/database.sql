CREATE DATABASE IF NOT EXISTS BolsaGest;
USE BolsaGest;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT 'usuario'
);

CREATE TABLE insumos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  cantidad_disponible INT NOT NULL DEFAULT 0,
  unidad_medida VARCHAR(20) NOT NULL
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  cantidad_disponible INT NOT NULL DEFAULT 0
);

CREATE TABLE produccion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_producto INT NOT NULL,
  cantidad_producida INT NOT NULL,
  fecha DATE NOT NULL,
  FOREIGN KEY (id_producto) REFERENCES productos(id)
);

CREATE TABLE produccion_insumos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_produccion INT NOT NULL,
  id_insumo INT NOT NULL,
  cantidad_usada INT NOT NULL,
  FOREIGN KEY (id_produccion) REFERENCES produccion(id) ON DELETE CASCADE,
  FOREIGN KEY (id_insumo) REFERENCES insumos(id)
);
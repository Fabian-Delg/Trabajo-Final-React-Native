const productosService = require('../services/productos.service');

async function listar(req, res) {
  const productos = await productosService.listar();
  res.json(productos);
}

async function obtener(req, res) {
  const producto = await productosService.obtener(req.params.id);
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json(producto);
}

async function crear(req, res) {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
  }
  const id = await productosService.crear(req.body);
  res.status(201).json({ id, mensaje: 'Producto creado' });
}

async function actualizar(req, res) {
  const filas = await productosService.actualizar(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json({ mensaje: 'Producto actualizado' });
}

async function actualizarParcial(req, res) {
  const filas = await productosService.actualizarParcial(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json({ mensaje: 'Producto actualizado parcialmente' });
}

async function eliminar(req, res) {
  const resultado = await productosService.eliminar(req.params.id);
  if (resultado.error) {
    return res.status(409).json({ mensaje: resultado.error });
  }
  if (resultado.filas === 0) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json({ mensaje: 'Producto eliminado' });
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

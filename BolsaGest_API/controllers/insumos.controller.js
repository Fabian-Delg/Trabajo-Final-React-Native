const insumosService = require('../services/insumos.service');

async function listar(req, res) {
  const insumos = await insumosService.listar();
  res.json(insumos);
}

async function obtener(req, res) {
  const insumo = await insumosService.obtener(req.params.id);
  if (!insumo) {
    return res.status(404).json({ mensaje: 'Insumo no encontrado' });
  }
  res.json(insumo);
}

async function crear(req, res) {
  const { nombre, cantidad_disponible, unidad_medida } = req.body;
  if (!nombre || cantidad_disponible === undefined || !unidad_medida) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
  }
  const id = await insumosService.crear(req.body);
  res.status(201).json({ id, mensaje: 'Insumo creado' });
}

async function actualizar(req, res) {
  const filas = await insumosService.actualizar(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Insumo no encontrado' });
  }
  res.json({ mensaje: 'Insumo actualizado' });
}

async function actualizarParcial(req, res) {
  const filas = await insumosService.actualizarParcial(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Insumo no encontrado' });
  }
  res.json({ mensaje: 'Insumo actualizado parcialmente' });
}

async function eliminar(req, res) {
  const resultado = await insumosService.eliminar(req.params.id);
  if (resultado.error) {
    return res.status(409).json({ mensaje: resultado.error });
  }
  if (resultado.filas === 0) {
    return res.status(404).json({ mensaje: 'Insumo no encontrado' });
  }
  res.json({ mensaje: 'Insumo eliminado' });
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

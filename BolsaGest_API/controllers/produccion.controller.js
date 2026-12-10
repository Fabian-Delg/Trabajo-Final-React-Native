const produccionService = require('../services/produccion.service');

async function listar(req, res) {
  const registros = await produccionService.listar();
  res.json(registros);
}

async function obtener(req, res) {
  const registro = await produccionService.obtener(req.params.id);
  if (!registro) {
    return res.status(404).json({ mensaje: 'Registro de produccion no encontrado' });
  }
  res.json(registro);
}

async function crear(req, res) {
  const { id_producto, insumos, cantidad_producida, fecha } = req.body;
  if (!id_producto || !Array.isArray(insumos) || insumos.length === 0 || !cantidad_producida || !fecha) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
  }

  const resultado = await produccionService.registrarProduccion(req.body);
  if (resultado.error) {
    return res.status(400).json({ mensaje: resultado.error });
  }
  res.status(201).json({ id: resultado.id, mensaje: 'Produccion registrada' });
}

async function actualizar(req, res) {
  const filas = await produccionService.actualizar(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Registro de produccion no encontrado' });
  }
  res.json({ mensaje: 'Registro actualizado' });
}

async function actualizarParcial(req, res) {
  const filas = await produccionService.actualizarParcial(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Registro de produccion no encontrado' });
  }
  res.json({ mensaje: 'Registro actualizado parcialmente' });
}

async function eliminar(req, res) {
  const filas = await produccionService.eliminar(req.params.id);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Registro de produccion no encontrado' });
  }
  res.json({ mensaje: 'Registro eliminado' });
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

const insumosData = require('../data/insumos.data');

async function listar() {
  return await insumosData.obtenerTodos();
}

async function obtener(id) {
  return await insumosData.obtenerPorId(id);
}

async function crear(insumo) {
  return await insumosData.crear(insumo);
}

async function actualizar(id, insumo) {
  return await insumosData.actualizar(id, insumo);
}

async function actualizarParcial(id, campos) {
  return await insumosData.actualizarParcial(id, campos);
}

async function eliminar(id) {
  return await insumosData.eliminar(id);
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

const productosData = require('../data/productos.data');

async function listar() {
  return await productosData.obtenerTodos();
}

async function obtener(id) {
  return await productosData.obtenerPorId(id);
}

async function crear(producto) {
  return await productosData.crear(producto);
}

async function actualizar(id, producto) {
  return await productosData.actualizar(id, producto);
}

async function actualizarParcial(id, campos) {
  return await productosData.actualizarParcial(id, campos);
}

async function eliminar(id) {
  return await productosData.eliminar(id);
}

module.exports = {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

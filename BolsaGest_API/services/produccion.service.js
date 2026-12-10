const produccionData = require('../data/produccion.data');
const insumosData = require('../data/insumos.data');
const productosData = require('../data/productos.data');

async function listar() {
  return await produccionData.obtenerTodos();
}

async function obtener(id) {
  return await produccionData.obtenerPorId(id);
}

async function registrarProduccion(produccion) {
  const { id_producto, cantidad_producida, insumos } = produccion;

  const producto = await productosData.obtenerPorId(id_producto);
  if (!producto) {
    return { error: 'Producto no encontrado' };
  }

  // Revisar todos los insumos ANTES de descontar nada
  const encontrados = [];
  for (const item of insumos) {
    const insumo = await insumosData.obtenerPorId(item.id_insumo);
    if (!insumo) {
      return { error: 'Insumo no encontrado' };
    }
    if (insumo.cantidad_disponible < item.cantidad_usada) {
      return { error: 'No hay suficiente ' + insumo.nombre };
    }
    encontrados.push({ insumo, cantidad: item.cantidad_usada });
  }

  for (const { insumo, cantidad } of encontrados) {
    await insumosData.actualizarParcial(insumo.id, {
      cantidad_disponible: insumo.cantidad_disponible - cantidad
    });
  }
  await productosData.actualizarParcial(id_producto, {
    cantidad_disponible: producto.cantidad_disponible + cantidad_producida
  });

  const id = await produccionData.crear(produccion);
  return { id };
}

async function actualizar(id, produccion) {
  return await produccionData.actualizar(id, produccion);
}

async function actualizarParcial(id, campos) {
  return await produccionData.actualizarParcial(id, campos);
}

async function eliminar(id) {
  return await produccionData.eliminar(id);
}

module.exports = {
  listar,
  obtener,
  registrarProduccion,
  actualizar,
  actualizarParcial,
  eliminar
};

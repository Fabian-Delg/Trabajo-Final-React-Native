const pool = require('../config/db');

// Agrega a cada producción su lista de insumos
async function conInsumos(filas) {
  if (filas.length === 0) return filas;
  const [insumos] = await pool.query(
    'SELECT id_produccion, id_insumo, cantidad_usada FROM produccion_insumos WHERE id_produccion IN (?)',
    [filas.map(f => f.id)]
  );
  return filas.map(f => ({
    ...f,
    insumos: insumos
      .filter(i => i.id_produccion === f.id)
      .map(i => ({ id_insumo: i.id_insumo, cantidad_usada: i.cantidad_usada }))
  }));
}

async function guardarInsumos(id, insumos) {
  await pool.query('DELETE FROM produccion_insumos WHERE id_produccion = ?', [id]);
  for (const i of insumos) {
    await pool.query(
      'INSERT INTO produccion_insumos (id_produccion, id_insumo, cantidad_usada) VALUES (?, ?, ?)',
      [id, i.id_insumo, i.cantidad_usada]
    );
  }
}

async function obtenerTodos() {
  const [filas] = await pool.query('SELECT * FROM produccion');
  return await conInsumos(filas);
}

async function obtenerPorId(id) {
  const [filas] = await pool.query('SELECT * FROM produccion WHERE id = ?', [id]);
  return (await conInsumos(filas))[0];
}

async function crear(produccion) {
  const { id_producto, cantidad_producida, fecha, insumos } = produccion;
  const [resultado] = await pool.query(
    'INSERT INTO produccion (id_producto, cantidad_producida, fecha) VALUES (?, ?, ?)',
    [id_producto, cantidad_producida, fecha]
  );
  await guardarInsumos(resultado.insertId, insumos);
  return resultado.insertId;
}

async function actualizar(id, produccion) {
  const { id_producto, cantidad_producida, fecha, insumos } = produccion;
  const [resultado] = await pool.query(
    'UPDATE produccion SET id_producto = ?, cantidad_producida = ?, fecha = ? WHERE id = ?',
    [id_producto, cantidad_producida, fecha, id]
  );
  if (resultado.affectedRows > 0 && Array.isArray(insumos)) {
    await guardarInsumos(id, insumos);
  }
  return resultado.affectedRows;
}

async function actualizarParcial(id, campos) {
  const claves = Object.keys(campos);
  const valores = Object.values(campos);
  const set = claves.map(campo => campo + ' = ?').join(', ');
  const [resultado] = await pool.query(
    'UPDATE produccion SET ' + set + ' WHERE id = ?',
    [...valores, id]
  );
  return resultado.affectedRows;
}

async function eliminar(id) {
  const [resultado] = await pool.query('DELETE FROM produccion WHERE id = ?', [id]);
  return resultado.affectedRows;
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

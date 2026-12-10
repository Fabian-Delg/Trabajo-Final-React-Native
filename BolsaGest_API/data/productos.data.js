const pool = require('../config/db');

async function obtenerTodos() {
  const [filas] = await pool.query('SELECT * FROM productos');
  return filas;
}

async function obtenerPorId(id) {
  const [filas] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);
  return filas[0];
}

async function crear(producto) {
  const { nombre, precio, cantidad_disponible } = producto;
  const [resultado] = await pool.query(
    'INSERT INTO productos (nombre, precio, cantidad_disponible) VALUES (?, ?, ?)',
    [nombre, precio, cantidad_disponible || 0]
  );
  return resultado.insertId;
}

async function actualizar(id, producto) {
  const { nombre, precio, cantidad_disponible } = producto;
  const [resultado] = await pool.query(
    'UPDATE productos SET nombre = ?, precio = ?, cantidad_disponible = ? WHERE id = ?',
    [nombre, precio, cantidad_disponible, id]
  );
  return resultado.affectedRows;
}

async function actualizarParcial(id, campos) {
  const claves = Object.keys(campos);
  const valores = Object.values(campos);
  const set = claves.map(campo => campo + ' = ?').join(', ');
  const [resultado] = await pool.query(
    'UPDATE productos SET ' + set + ' WHERE id = ?',
    [...valores, id]
  );
  return resultado.affectedRows;
}

async function eliminar(id) {
  try {
    const [resultado] = await pool.query('DELETE FROM productos WHERE id = ?', [id]);
    return { filas: resultado.affectedRows };
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return { error: 'No se puede eliminar, el producto tiene registros de produccion asociados' };
    }
    throw error;
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

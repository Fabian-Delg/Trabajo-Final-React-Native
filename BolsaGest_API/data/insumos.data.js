const pool = require('../config/db');

async function obtenerTodos() {
  const [filas] = await pool.query('SELECT * FROM insumos');
  return filas;
}

async function obtenerPorId(id) {
  const [filas] = await pool.query('SELECT * FROM insumos WHERE id = ?', [id]);
  return filas[0];
}

async function crear(insumo) {
  const { nombre, cantidad_disponible, unidad_medida } = insumo;
  const [resultado] = await pool.query(
    'INSERT INTO insumos (nombre, cantidad_disponible, unidad_medida) VALUES (?, ?, ?)',
    [nombre, cantidad_disponible, unidad_medida]
  );
  return resultado.insertId;
}

async function actualizar(id, insumo) {
  const { nombre, cantidad_disponible, unidad_medida } = insumo;
  const [resultado] = await pool.query(
    'UPDATE insumos SET nombre = ?, cantidad_disponible = ?, unidad_medida = ? WHERE id = ?',
    [nombre, cantidad_disponible, unidad_medida, id]
  );
  return resultado.affectedRows;
}

async function actualizarParcial(id, campos) {
  const claves = Object.keys(campos);
  const valores = Object.values(campos);
  const set = claves.map(campo => campo + ' = ?').join(', ');
  const [resultado] = await pool.query(
    'UPDATE insumos SET ' + set + ' WHERE id = ?',
    [...valores, id]
  );
  return resultado.affectedRows;
}

async function eliminar(id) {
  try {
    const [resultado] = await pool.query('DELETE FROM insumos WHERE id = ?', [id]);
    return { filas: resultado.affectedRows };
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return { error: 'No se puede eliminar, el insumo tiene registros de produccion asociados' };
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

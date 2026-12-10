const pool = require('../config/db');

async function obtenerTodos() {
  const [filas] = await pool.query('SELECT id, nombre, email, rol FROM usuarios');
  return filas;
}

async function obtenerPorId(id) {
  const [filas] = await pool.query('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?', [id]);
  return filas[0];
}

async function obtenerPorEmail(email) {
  const [filas] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  return filas[0];
}

async function crear(usuario) {
  const { nombre, email, password, rol } = usuario;
  const [resultado] = await pool.query(
    'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
    [nombre, email, password, rol || 'usuario']
  );
  return resultado.insertId;
}

async function actualizar(id, usuario) {
  const { nombre, email, rol } = usuario;
  const [resultado] = await pool.query(
    'UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?',
    [nombre, email, rol, id]
  );
  return resultado.affectedRows;
}

async function actualizarParcial(id, campos) {
  const claves = Object.keys(campos);
  const valores = Object.values(campos);
  const set = claves.map(campo => campo + ' = ?').join(', ');
  const [resultado] = await pool.query(
    'UPDATE usuarios SET ' + set + ' WHERE id = ?',
    [...valores, id]
  );
  return resultado.affectedRows;
}

async function eliminar(id) {
  const [resultado] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
  return resultado.affectedRows;
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  obtenerPorEmail,
  crear,
  actualizar,
  actualizarParcial,
  eliminar
};

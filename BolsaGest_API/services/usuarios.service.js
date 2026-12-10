const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usuariosData = require('../data/usuarios.data');

async function listar() {
  return await usuariosData.obtenerTodos();
}

async function obtener(id) {
  return await usuariosData.obtenerPorId(id);
}

async function registrar(usuario) {
  const passwordHasheado = await bcrypt.hash(usuario.password, 10);
  const id = await usuariosData.crear({ ...usuario, password: passwordHasheado });
  return id;
}

async function login(email, password) {
  const usuario = await usuariosData.obtenerPorEmail(email);
  if (!usuario) {
    return null;
  }

  const passwordValido = await bcrypt.compare(password, usuario.password);
  if (!passwordValido) {
    return null;
  }

  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  };
}

async function actualizar(id, usuario) {
  return await usuariosData.actualizar(id, usuario);
}

async function actualizarParcial(id, campos) {
  return await usuariosData.actualizarParcial(id, campos);
}

async function eliminar(id) {
  return await usuariosData.eliminar(id);
}

module.exports = {
  listar,
  obtener,
  registrar,
  login,
  actualizar,
  actualizarParcial,
  eliminar
};

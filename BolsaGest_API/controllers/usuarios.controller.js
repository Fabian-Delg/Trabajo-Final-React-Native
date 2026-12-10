const usuariosService = require('../services/usuarios.service');

async function listar(req, res) {
  const usuarios = await usuariosService.listar();
  res.json(usuarios);
}

async function obtener(req, res) {
  const usuario = await usuariosService.obtener(req.params.id);
  if (!usuario) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json(usuario);
}

async function registrar(req, res) {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) {
    return res.status(400).json({ mensaje: 'Faltan datos obligatorios' });
  }
  const id = await usuariosService.registrar(req.body);
  res.status(201).json({ id, mensaje: 'Usuario registrado' });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ mensaje: 'Email y password son obligatorios' });
  }
  const resultado = await usuariosService.login(email, password);
  if (!resultado) {
    return res.status(401).json({ mensaje: 'Credenciales invalidas' });
  }
  res.json({
    token: resultado.token,
    usuario: resultado.usuario
  });
}

async function actualizar(req, res) {
  const filas = await usuariosService.actualizar(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json({ mensaje: 'Usuario actualizado' });
}

async function actualizarParcial(req, res) {
  const filas = await usuariosService.actualizarParcial(req.params.id, req.body);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json({ mensaje: 'Usuario actualizado parcialmente' });
}

async function eliminar(req, res) {
  const filas = await usuariosService.eliminar(req.params.id);
  if (filas === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json({ mensaje: 'Usuario eliminado' });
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

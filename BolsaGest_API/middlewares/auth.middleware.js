const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
  const encabezado = req.headers['authorization'];
  if (!encabezado) {
    return res.status(401).json({ mensaje: 'Token no proporcionado' });
  }

  const token = encabezado.split(' ')[1];
  if (!token) {
    return res.status(401).json({ mensaje: 'Token mal formado' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (error, datos) => {
    if (error) {
      return res.status(403).json({ mensaje: 'Token invalido o expirado' });
    }
    req.usuario = datos;
    next();
  });
}

module.exports = verificarToken;

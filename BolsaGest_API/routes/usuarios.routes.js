const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuarios.controller');
const verificarToken = require('../middlewares/auth.middleware');

router.post('/registro', usuariosController.registrar);
router.post('/login', usuariosController.login);

router.get('/', verificarToken, usuariosController.listar);
router.get('/:id', verificarToken, usuariosController.obtener);
router.put('/:id', verificarToken, usuariosController.actualizar);
router.patch('/:id', verificarToken, usuariosController.actualizarParcial);
router.delete('/:id', verificarToken, usuariosController.eliminar);

module.exports = router;

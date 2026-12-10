const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');
const verificarToken = require('../middlewares/auth.middleware');

router.use(verificarToken);

router.get('/', productosController.listar);
router.get('/:id', productosController.obtener);
router.post('/', productosController.crear);
router.put('/:id', productosController.actualizar);
router.patch('/:id', productosController.actualizarParcial);
router.delete('/:id', productosController.eliminar);

module.exports = router;

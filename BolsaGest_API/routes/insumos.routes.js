const express = require('express');
const router = express.Router();
const insumosController = require('../controllers/insumos.controller');
const verificarToken = require('../middlewares/auth.middleware');

router.use(verificarToken);

router.get('/', insumosController.listar);
router.get('/:id', insumosController.obtener);
router.post('/', insumosController.crear);
router.put('/:id', insumosController.actualizar);
router.patch('/:id', insumosController.actualizarParcial);
router.delete('/:id', insumosController.eliminar);

module.exports = router;

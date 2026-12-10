const express = require('express');
const router = express.Router();
const produccionController = require('../controllers/produccion.controller');
const verificarToken = require('../middlewares/auth.middleware');

router.use(verificarToken);

router.get('/', produccionController.listar);
router.get('/:id', produccionController.obtener);
router.post('/', produccionController.crear);
router.put('/:id', produccionController.actualizar);
router.patch('/:id', produccionController.actualizarParcial);
router.delete('/:id', produccionController.eliminar);

module.exports = router;

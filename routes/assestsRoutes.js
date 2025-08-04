// routes/assetsRoutes.js
const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/assetsController');

router.get(   '/',    ctrl.getAll);
router.post(  '/',    ctrl.create);
router.put(   '/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;

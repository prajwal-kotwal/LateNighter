// routes/portfolioRoutes.js
const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/portfolioController');

router.get('/', ctrl.get);

module.exports = router;

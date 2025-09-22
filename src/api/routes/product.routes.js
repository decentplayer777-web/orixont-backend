'use strict';
const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const productController = require('../controllers/product.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

router.use(authenticateToken);

router.get(apiConstants.routes.count, productController.getCount);
router.post(apiConstants.routes.root, productController.create);
router.get(apiConstants.routes.root, productController.getAll);
router.get(apiConstants.routes.byId, productController.getById);
router.put(apiConstants.routes.byId, productController.update);
router.delete(apiConstants.routes.byId, productController.remove);
router.get(apiConstants.routes.bySegment, productController.getBySegment);
router.get(apiConstants.routes.byPlanogram, productController.getByPlanogram);

module.exports = router;

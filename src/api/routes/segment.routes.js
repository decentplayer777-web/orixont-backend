'use strict';
const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const segmentController = require('../controllers/segment.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

router.use(authenticateToken);

router.get(apiConstants.routes.count, segmentController.getCount);
router.post(apiConstants.routes.root, segmentController.create);
router.get(apiConstants.routes.root, segmentController.getAll);
router.get(apiConstants.routes.byId, segmentController.getById);
router.put(apiConstants.routes.byId, segmentController.update);
router.delete(apiConstants.routes.byId, segmentController.remove);
router.get(apiConstants.routes.byPlanogram, segmentController.getByPlanogram);

module.exports = router;

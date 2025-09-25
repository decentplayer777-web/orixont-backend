'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const planogramController = require('../controllers/planogram.controllers');
const {
  authenticateToken,
  requireCompanyAccess,
} = require('../middlewares/auth.middleware');

router.use(authenticateToken);
router.use(requireCompanyAccess);

router.get(apiConstants.routes.count, planogramController.getCount);
router.post(apiConstants.routes.root, planogramController.create);
router.get(apiConstants.routes.root, planogramController.getAll);
router.get(apiConstants.routes.byId, planogramController.getById);
router.put(apiConstants.routes.byId, planogramController.update);
router.delete(apiConstants.routes.byId, planogramController.remove);
router.get(apiConstants.routes.byUser, planogramController.getByUser);
router.put(apiConstants.routes.fullUpdate, planogramController.fullUpdate);

module.exports = router;

'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const storeController = require('../controllers/store.controller');
const {
  authenticateToken,
  requireCompanyAccess,
} = require('../middlewares/auth.middleware');

router.use(authenticateToken);
router.use(requireCompanyAccess);

router.get(apiConstants.routes.count, storeController.getCount);
router.post(apiConstants.routes.root, storeController.create);
router.get(apiConstants.routes.root, storeController.getAll);
router.get(apiConstants.routes.byId, storeController.getById);
router.put(apiConstants.routes.byId, storeController.update);
router.delete(apiConstants.routes.byId, storeController.remove);
router.get(apiConstants.routes.byCompany, storeController.getByCompany);

module.exports = router;

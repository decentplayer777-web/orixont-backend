'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const userController = require('../controllers/user.controller');
const {
  authenticateToken,
  requireCompanyAccess,
} = require('../middlewares/auth.middleware');

router.use(authenticateToken);
router.use(requireCompanyAccess);

router.get(apiConstants.routes.count, userController.getCount);
router.post(apiConstants.routes.root, userController.create);
router.get(apiConstants.routes.root, userController.getAll);
router.get(apiConstants.routes.byId, userController.getById);
router.put(apiConstants.routes.byId, userController.update);
router.delete(apiConstants.routes.byId, userController.remove);
router.get(apiConstants.routes.byCompany, userController.getByCompany);

module.exports = router;

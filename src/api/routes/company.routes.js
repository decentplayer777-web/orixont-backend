'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const companyController = require('../controllers/company.controller');
const {
  authenticateToken,
  requireCompanyAccess,
} = require('../middlewares/auth.middleware');

router.use(authenticateToken);
router.use(requireCompanyAccess);

router.get(apiConstants.routes.count, companyController.getCount);
router.post(apiConstants.routes.root, companyController.create);
router.get(apiConstants.routes.root, companyController.getAll);
router.get(apiConstants.routes.byId, companyController.getById);
router.put(apiConstants.routes.byId, companyController.update);
router.delete(apiConstants.routes.byId, companyController.remove);
router.get(apiConstants.routes.stores, companyController.getStores);
router.get(apiConstants.routes.users, companyController.getUsers);

module.exports = router;

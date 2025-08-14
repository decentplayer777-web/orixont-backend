'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const companyController = require('../controllers/company.controller');

router.post(apiConstants.routes.root, companyController.create);
router.get(apiConstants.routes.root, companyController.getAll);
router.get(apiConstants.routes.byId, companyController.getById);
router.put(apiConstants.routes.byId, companyController.update);
router.delete(apiConstants.routes.byId, companyController.remove);

module.exports = router;

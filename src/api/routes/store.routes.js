'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const storeController = require('../controllers/store.controller');

router.post(apiConstants.routes.root, storeController.create);
router.get(apiConstants.routes.root, storeController.getAll);
router.get(apiConstants.routes.byId, storeController.getById);
router.put(apiConstants.routes.byId, storeController.update);
router.delete(apiConstants.routes.byId, storeController.remove);

module.exports = router;

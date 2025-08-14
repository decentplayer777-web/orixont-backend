'use strict';

const express = require('express');
const router = express.Router();
const apiConstants = require('../../core/constants/api_constants');
const userController = require('../controllers/user.controller');

router.post(apiConstants.routes.root, userController.create);
router.get(apiConstants.routes.root, userController.getAll);
router.get(apiConstants.routes.byId, userController.getById);
router.put(apiConstants.routes.byId, userController.update);
router.delete(apiConstants.routes.byId, userController.remove);

module.exports = router;

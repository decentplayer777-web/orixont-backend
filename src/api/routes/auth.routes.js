'use strict';

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const authConstants = require('../../core/constants/auth_constants');

router.post(authConstants.routes.login, authController.login);
router.get(
  authConstants.routes.verify,
  authenticateToken,
  authController.verifyToken
);
router.get(authConstants.routes.isTokenValid, authController.isTokenValid);

module.exports = router;

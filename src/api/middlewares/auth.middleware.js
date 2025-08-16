'use strict';

const authService = require('../../core/auth/auth_service');
const apiConstants = require('../../core/constants/api_constants');
const authConstants = require('../../core/constants/auth_constants');

const authenticateToken = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(authConstants.status.unauthorized).json({
        success: apiConstants.response.failure,
        message: authConstants.messages.tokenRequired,
      });
    }

    // Verify token
    const decoded = await authService.verifyToken(token);

    // Add user info to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(authConstants.status.unauthorized).json({
      success: apiConstants.response.failure,
      message: error.message,
    });
  }
};

const requireCompanyAccess = async (req, res, next) => {
  try {
    if (!req.user.companyId) {
      return res.status(authConstants.status.forbidden).json({
        success: apiConstants.response.failure,
        message: 'Company access required',
      });
    }
    next();
  } catch (error) {
    return res.status(authConstants.status.forbidden).json({
      success: apiConstants.response.failure,
      message: error.message,
    });
  }
};

module.exports = {
  authenticateToken,
  requireCompanyAccess,
};

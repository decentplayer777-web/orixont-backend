'use strict';

const authService = require('../../core/auth/auth_service');
const apiConstants = require('../../core/constants/api_constants');
const authConstants = require('../../core/constants/auth_constants');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(authConstants.status.badRequest).json({
        success: apiConstants.response.failure,
        message: authConstants.messages.emailPasswordRequired,
      });
    }

    const result = await authService.login(email, password);

    res.status(authConstants.status.ok).json({
      success: apiConstants.response.success,
      message: result.message,
      data: result.user,
      token: result.token,
    });
  } catch (error) {
    res.status(authConstants.status.unauthorized).json({
      success: apiConstants.response.failure,
      message: error.message,
    });
  }
};

exports.verifyToken = async (req, res) => {
  try {
    res.status(authConstants.status.ok).json({
      success: apiConstants.response.success,
      message: authConstants.messages.tokenValid,
      data: {
        userId: req.user.userId,
        email: req.user.email,
        companyId: req.user.companyId,
        companyName: req.user.companyName,
      },
    });
  } catch (error) {
    res.status(authConstants.status.serverError).json({
      success: apiConstants.response.failure,
      message: error.message,
    });
  }
};

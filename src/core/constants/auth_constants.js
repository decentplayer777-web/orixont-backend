'use strict';

const authConstants = {
  jwt: {
    secret:
      process.env.JWT_SECRET ||
      'your-super-secret-jwt-key-change-in-production',
    expiresIn: '30d',
    refreshExpiresIn: '7d',
  },

  bcrypt: {
    saltRounds: 12,
  },

  header: {
    key: 'authorization',
    value: 'Bearer',
  },

  messages: {
    loginSuccess: 'Login successful',
    loginFailed: 'Invalid email or password',
    tokenRequired: 'Access token is required',
    tokenInvalid: 'Invalid or expired token',
    unauthorized: 'Unauthorized access',
    userNotFound: 'User not found',
    emailPasswordRequired: 'Email and password are required',
    tokenValid: 'Token is valid',
    userInactive: 'Failed to Login, User account is inactive',
  },

  status: {
    unauthorized: 401,
    forbidden: 403,
    badRequest: 400,
    ok: 200,
    serverError: 500,
  },

  routes: {
    root: '/api/auth',
    login: '/login',
    verify: '/verify',
    isTokenValid: '/check-token',
  },
};

module.exports = authConstants;

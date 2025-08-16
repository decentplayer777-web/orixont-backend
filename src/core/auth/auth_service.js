'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../../lib/prisma');
const authConstants = require('../constants/auth_constants');

const authService = {
  async login(email, password) {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user) {
      throw new Error(authConstants.messages.loginFailed);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error(authConstants.messages.loginFailed);
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        companyId: user.companyId,
        companyName: user.company?.name,
      },
      authConstants.jwt.secret,
      { expiresIn: authConstants.jwt.expiresIn }
    );

    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;

    return {
      user: userWithoutPassword,
      token,
      message: authConstants.messages.loginSuccess,
    };
  },

  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, authConstants.jwt.secret);
      return decoded;
    } catch {
      throw new Error(authConstants.messages.tokenInvalid);
    }
  },

  async hashPassword(password) {
    return bcrypt.hash(password, authConstants.bcrypt.saltRounds);
  },

  async comparePassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  },
};

module.exports = authService;

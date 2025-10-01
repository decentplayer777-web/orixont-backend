'use strict';

// const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../../lib/prisma');
const authConstants = require('../constants/auth_constants');
const adminConstants = require('../constants/admin_constants');

const authService = {
  async login(email, password) {
    if (email === adminConstants.credentials.email) {
      return this.handleAdminLogin(password);
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { company: true },
    });

    if (!user) {
      throw new Error(authConstants.messages.loginFailed);
    }

    // const isValidPassword = await bcrypt.compare(password, user.password);
    // if (!isValidPassword) {
    //   throw new Error(authConstants.messages.loginFailed);
    // }

    if (password !== user.password) {
      throw new Error(authConstants.messages.loginFailed);
    }

    const token = this.generateToken(user);
    return {
      message: authConstants.messages.loginSuccess,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        companyId: user.companyId,
        company: user.company
          ? {
              id: user.company.id,
              name: user.company.name,
            }
          : null,
      },
      token,
    };
  },

  async handleAdminLogin(password) {
    let adminUser = await prisma.user.findUnique({
      where: { email: adminConstants.credentials.email },
    });

    if (!adminUser) {
      adminUser = await this.createAdminUser();
    }

    if (password !== adminConstants.credentials.password) {
      throw new Error(authConstants.messages.loginFailed);
    }

    const token = this.generateToken(adminUser);
    return {
      message: adminConstants.messages.adminLogin,
      user: {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email,
        companyId: null,
        company: null,
      },
      token,
    };
  },

  async createAdminUser() {
    const adminUser = await prisma.user.create({
      data: {
        name: adminConstants.credentials.name,
        email: adminConstants.credentials.email,
        // password: await bcrypt.hash(adminConstants.credentials.password, 12),
        password: adminConstants.credentials.password,
      },
    });

    return adminUser;
  },

  generateToken(user) {
    return jwt.sign(
      {
        userId: user.id,
        email: user.email,
        companyId: user.companyId,
        companyName: user.companyId ? 'Company User' : 'System Admin',
      },
      authConstants.jwt.secret,
      { expiresIn: authConstants.jwt.expiresIn }
    );
  },

  async verifyToken(token) {
    try {
      return jwt.verify(token, authConstants.jwt.secret);
    } catch {
      throw new Error(authConstants.messages.tokenInvalid);
    }
  },
};

module.exports = authService;

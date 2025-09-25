'use strict';

const prisma = require('../../lib/prisma');

const planogramService = {
  async create(data) {
    return prisma.planogram.create({ data });
  },

  async getAll() {
    return prisma.planogram.findMany({
      include: {
        store: true,
        segments: true,
      },
    });
  },

  async getById(id) {
    return prisma.planogram.findUnique({
      where: { id },
      include: {
        store: true,
        segments: true,
      },
    });
  },

  async getByUser(userId) {
    return prisma.planogram.findMany({
      where: { createdById: userId },
      include: {
        store: true,
        segments: true,
        products: true,
      },
    });
  },

  async update(id, data) {
    return prisma.planogram.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.planogram.delete({
      where: { id },
    });
  },

  async getByCompany(companyId) {
    return prisma.planogram.findMany({
      where: { companyId },
    });
  },

  async getCount() {
    return prisma.planogram.count();
  },
};

module.exports = planogramService;

'use strict';
const prisma = require('../../lib/prisma');

const productService = {
  async create(data) {
    return prisma.product.create({ data });
  },

  async getAll() {
    return prisma.product.findMany({
      include: {
        planogram: true,
        segment: true,
      },
    });
  },

  async getById(id) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        planogram: true,
        segment: true,
      },
    });
  },

  async update(id, data) {
    return prisma.product.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.product.delete({
      where: { id },
    });
  },

  async getBySegment(segmentId) {
    return prisma.product.findMany({
      where: { segmentId },
      include: {
        segment: true,
      },
    });
  },

  async getByPlanogram(planogramId) {
    return prisma.product.findMany({
      where: { planogramId },
      include: {
        planogram: true,
      },
    });
  },

  async getCount() {
    return prisma.product.count();
  },
};

module.exports = productService;

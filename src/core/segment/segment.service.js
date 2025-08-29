'use strict';
const prisma = require('../../lib/prisma');

const segmentService = {
  async create(data) {
    return prisma.segment.create({ data });
  },

  async getAll() {
    return prisma.segment.findMany({
      include: {
        planogram: true,
      },
    });
  },

  async getById(id) {
    return prisma.segment.findUnique({
      where: { id },
      include: {
        planogram: true,
      },
    });
  },

  async update(id, data) {
    return prisma.segment.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.segment.delete({
      where: { id },
    });
  },

  async getByPlanogram(planogramId) {
    return prisma.segment.findMany({
      where: { planogramId },
    });
  },

  async getCount() {
    return prisma.segment.count();
  },
};

module.exports = segmentService;

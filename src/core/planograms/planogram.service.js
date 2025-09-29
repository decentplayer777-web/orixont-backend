'use strict';

const prisma = require('../../lib/prisma');

const planogramService = {
  async create(data) {
    let createdByName = null;

    if (data.createdById) {
      const user = await prisma.user.findUnique({
        where: { id: data.createdById },
        select: { name: true },
      });
      createdByName = user?.name || null;
    }

    return prisma.planogram.create({
      data: {
        ...data,
        createdByName,
      },
    });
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
    return prisma.$transaction(async tx => {
      await tx.product.deleteMany({
        where: {
          segment: {
            planogramId: id,
          },
        },
      });

      await tx.product.deleteMany({
        where: { planogramId: id },
      });

      await tx.segment.deleteMany({
        where: { planogramId: id },
      });

      return tx.planogram.delete({
        where: { id },
      });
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

  async fullUpdate(planogramId, { planogram, segments, products }) {
    return prisma.$transaction(async tx => {
      const updatedPlanogram = await tx.planogram.update({
        where: { id: planogramId },
        data: planogram,
      });

      if (segments && segments.length > 0) {
        for (const seg of segments) {
          await tx.segment.update({
            where: { id: seg.id },
            data: { imageUrl: seg.imageUrl },
          });
        }
      }

      if (products && products.length > 0) {
        for (const product of products) {
          if (product.id) {
            await tx.product.update({
              where: { id: product.id },
              data: {
                barCode: product.barCode,
                shelf: product.shelf,
                position: product.position,
                noOfFacings: product.noOfFacings,
                planogramId,
                segmentId: product.segmentId,
              },
            });
          } else {
            await tx.product.create({
              data: {
                barCode: product.barCode,
                shelf: product.shelf,
                position: product.position,
                noOfFacings: product.noOfFacings,
                planogramId,
                segmentId: product.segmentId,
              },
            });
          }
        }
      }

      return updatedPlanogram;
    });
  },
};

module.exports = planogramService;

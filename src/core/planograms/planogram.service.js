'use strict';

const prisma = require('../../lib/prisma');

const planogramService = {
  async create(data) {
    return prisma.planogram.create({
      data,
    });
  },

  async getAll() {
    const planograms = await prisma.planogram.findMany({
      include: {
        store: true,
        segments: true,
        createdBy: { select: { name: true } },
      },
    });

    return planograms.map(p => ({
      ...p,
      createdByName: p.createdBy?.name || null,
    }));
  },

  async getById(id) {
    const planogram = await prisma.planogram.findUnique({
      where: { id },
      include: {
        store: true,
        segments: true,
        createdBy: { select: { name: true } },
      },
    });

    return planogram
      ? {
          ...planogram,
          createdByName: planogram.createdBy?.name || null,
        }
      : null;
  },

  async getByUser(userId) {
    const planograms = await prisma.planogram.findMany({
      where: { createdById: userId },
      include: {
        store: true,
        segments: true,
        products: true,
        createdBy: { select: { name: true } },
      },
    });

    return planograms.map(p => ({
      ...p,
      createdByName: p.createdBy?.name || null,
    }));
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
    const planograms = await prisma.planogram.findMany({
      where: { companyId },
      include: {
        store: true,
        segments: true,
        createdBy: { select: { name: true } },
      },
    });

    return planograms.map(p => ({
      ...p,
      createdByName: p.createdBy?.name || null,
    }));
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

const prisma = require('../../lib/prisma');

const companyService = {
  async create(data) {
    return prisma.company.create({
      data,
    });
  },

  async getAll() {
    return prisma.company.findMany({
      include: {
        stores: true,
        users: {
          where: { isDeleted: false },
        },
      },
    });
  },

  async getById(id) {
    return prisma.company.findUnique({
      where: { id },
      include: {
        stores: true,
        users: {
          where: { isDeleted: false },
        },
      },
    });
  },

  async update(id, data) {
    return prisma.company.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.$transaction(async tx => {
      await tx.store.deleteMany({
        where: { companyId: id },
      });

      await tx.user.deleteMany({
        where: { companyId: id },
      });

      return tx.company.delete({
        where: { id },
      });
    });
  },

  async getCount() {
    return prisma.company.count();
  },
};

module.exports = companyService;

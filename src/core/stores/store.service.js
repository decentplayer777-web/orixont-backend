const prisma = require('../../lib/prisma');

const storeService = {
  async create(data) {
    if (!data.companyId) {
      throw new Error('companyId is required');
    }

    const company = await prisma.company.findUnique({
      where: { id: data.companyId },
    });

    if (!company) {
      throw new Error('Company not found');
    }

    return prisma.store.create({
      data,
    });
  },

  async getAll() {
    return prisma.store.findMany({});
  },

  async getById(id) {
    return prisma.store.findUnique({
      where: { id },
    });
  },

  async update(id, data) {
    if (data.companyId) {
      const company = await prisma.company.findUnique({
        where: { id: data.companyId },
      });

      if (!company) {
        throw new Error('Company not found');
      }
    }

    return prisma.store.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.store.delete({
      where: { id },
    });
  },

  async getByCompany(companyId) {
    return prisma.store.findMany({
      where: { companyId },
    });
  },

  async getCount() {
    return prisma.store.count();
  },
};

module.exports = storeService;

const prisma = require('../../lib/prisma');

const companyService = {
  async create(data) {
    return prisma.company.create({
      data,
    });
  },

  async getAll() {
    return prisma.company.findMany();
  },

  async getById(id) {
    return prisma.company.findUnique({
      where: { id },
    });
  },

  async update(id, data) {
    return prisma.company.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.company.delete({
      where: { id },
    });
  },
};

module.exports = companyService;

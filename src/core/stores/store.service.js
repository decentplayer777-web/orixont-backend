const prisma = require('../../lib/prisma');

const storeService = {
  async create(data) {
    return prisma.store.create({
      data,
    });
  },

  async getAll() {
    return prisma.store.findMany();
  },

  async getById(id) {
    return prisma.store.findUnique({
      where: { id },
    });
  },

  async update(id, data) {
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
};

module.exports = storeService;

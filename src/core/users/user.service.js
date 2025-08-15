const prisma = require('../../lib/prisma');

const userService = {
  async create(data) {
    return prisma.user.create({
      data,
    });
  },

  async getAll() {
    return prisma.user.findMany();
  },

  async getById(id) {
    return prisma.user.findUnique({
      where: { id },
    });
  },

  async update(id, data) {
    return prisma.user.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.user.delete({
      where: { id },
    });
  },
};

module.exports = userService;

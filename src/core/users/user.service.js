const prisma = require('../../lib/prisma');
const bcrypt = require('bcryptjs');

const userService = {
  async create(data) {
    if (data.email !== 'admin@orixont.com' && !data.companyId) {
      throw new Error('companyId is required for non-admin users');
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    if (data.companyId) {
      const company = await prisma.company.findUnique({
        where: { id: data.companyId },
      });
      if (!company) {
        throw new Error('Company not found');
      }
    }

    return prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
      include: {
        company: true,
      },
    });
  },

  async getAll() {
    return prisma.user.findMany({
      include: {
        company: true,
      },
    });
  },

  async getById(id) {
    return prisma.user.findUnique({
      where: { id },
    });
  },

  async update(id, data) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 12);
    }

    if (data.companyId) {
      const company = await prisma.company.findUnique({
        where: { id: data.companyId },
      });

      if (!company) {
        throw new Error('Company not found');
      }
    }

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

  async getByCompany(companyId) {
    return prisma.user.findMany({
      where: { companyId },
      include: {
        company: true,
      },
    });
  },

  async getCount() {
    return prisma.user.count();
  },
};

module.exports = userService;

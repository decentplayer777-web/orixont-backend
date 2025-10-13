const prisma = require('../../lib/prisma');

const userService = {
  async create(data) {
    if (data.email !== 'admin@orixont.com' && !data.companyId) {
      throw new Error('companyId is required for non-admin users');
    }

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
      },
      include: {
        company: true,
      },
    });
  },

  async getAll() {
    return prisma.user.findMany({
      where: { isDeleted: false },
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
    const user = await prisma.user.findUnique({
      where: { id },
      include: { planograms: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const hasPlanograms = user.planograms && user.planograms.length > 0;

    if (hasPlanograms) {
      return prisma.user.update({
        where: { id },
        data: { isDeleted: true },
      });
    } else {
      return prisma.user.delete({
        where: { id },
      });
    }
  },

  async getByCompany(companyId) {
    return prisma.user.findMany({
      where: {
        companyId,
        isDeleted: false,
      },
      include: {
        company: true,
      },
    });
  },

  async getCount() {
    return prisma.user.count({
      where: {
        isDeleted: false,
      },
    });
  },
};

module.exports = userService;

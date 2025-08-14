const { company } = require('../models');

const companyRepository = {
  async create(data) {
    return company.create(data);
  },
  async findAll() {
    return company.findAll();
  },
  async findById(id) {
    return company.findByPk(id);
  },
  async update(id, data) {
    return company.update(data, { where: { id } });
  },
  async delete(id) {
    return company.destroy({ where: { id } });
  },
};

module.exports = companyRepository;

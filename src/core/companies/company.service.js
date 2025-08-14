const companyRepo = require('../../db/repositories/company.repo');

const companyService = {
  async create(data) {
    return companyRepo.create(data);
  },
  async getAll() {
    return companyRepo.findAll();
  },
  async getById(id) {
    return companyRepo.findById(id);
  },
  async update(id, data) {
    return companyRepo.update(id, data);
  },
  async remove(id) {
    return companyRepo.delete(id);
  },
};

module.exports = companyService;

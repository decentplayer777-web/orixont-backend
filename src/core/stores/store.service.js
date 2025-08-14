const storeRepo = require('../../db/repositories/store.repo');

const storeService = {
  async create(data) {
    return storeRepo.create(data);
  },
  async getAll() {
    return storeRepo.findAll();
  },
  async getById(id) {
    return storeRepo.findById(id);
  },
  async update(id, data) {
    return storeRepo.update(id, data);
  },
  async remove(id) {
    return storeRepo.delete(id);
  },
};

module.exports = storeService;

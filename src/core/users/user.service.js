const userRepo = require('../../db/repositories/user.repo');

const userService = {
  async create(data) {
    return userRepo.create(data);
  },
  async getAll() {
    return userRepo.findAll();
  },
  async getById(id) {
    return userRepo.findById(id);
  },
  async update(id, data) {
    return userRepo.update(id, data);
  },
  async remove(id) {
    return userRepo.delete(id);
  },
};

module.exports = userService;

const { user } = require('../models');

const userRepository = {
  async create(data) {
    return user.create(data);
  },
  async findAll() {
    return user.findAll();
  },
  async findById(id) {
    return user.findByPk(id);
  },
  async update(id, data) {
    return user.update(data, { where: { id } });
  },
  async delete(id) {
    return user.destroy({ where: { id } });
  },
};

module.exports = userRepository;

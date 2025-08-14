const { store } = require('../models');

const storeRepository = {
  async create(data) {
    return store.create(data);
  },
  async findAll() {
    return store.findAll();
  },
  async findById(id) {
    return store.findByPk(id);
  },
  async update(id, data) {
    return store.update(data, { where: { id } });
  },
  async delete(id) {
    return store.destroy({ where: { id } });
  },
};

module.exports = storeRepository;

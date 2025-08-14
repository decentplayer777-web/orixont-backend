// src/db/models/index.js
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || 'postgres',
    logging: false,
  }
);

const company = require('./company.model')(sequelize, DataTypes);
const store = require('./store.model')(sequelize, DataTypes);
const user = require('./user.model')(sequelize, DataTypes);

module.exports = {
  sequelize,
  Sequelize,
  DataTypes,
  company,
  store,
  user,
};

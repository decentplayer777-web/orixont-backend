const { sequelize } = require('../db/models');
const logger = require('../utils/logger');

(async () => {
  try {
    await sequelize.authenticate();
    logger.info('✅ Database connected successfully.');
    process.exit(0);
  } catch (error) {
    logger.error('❌ Unable to connect to the database:', error);
    process.exit(1);
  }
})();

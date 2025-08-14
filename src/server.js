'use strict';

const app = require('./app');
const port = process.env.PORT || 3000;
const { sequelize } = require('./db/models');
const logger = require('./utils/logger');

sequelize
  .sync({ alter: true })
  .then(() => {
    logger.info('✅ Database synced');
    app.listen(port, () => {
      logger.info(`Server running on port ${port}`);
    });
  })
  .catch(err => {
    logger.error('❌ Failed to sync database:', err);
  });

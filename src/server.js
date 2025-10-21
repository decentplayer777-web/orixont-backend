const app = require('./app');
const prisma = require('./lib/prisma');
const logger = require('./utils/logger');

async function startServer() {
  try {
    await prisma.$connect();
    logger.info('✅ Database connected successfully');

    if (process.env.NODE_ENV !== 'production') {
      const port = process.env.PORT || 3000;
      app.listen(port, () => {
        logger.info(`🚀 Server running locally on port ${port}`);
      });
    }
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

module.exports = app;

// const app = require('./app');
// const port = process.env.PORT || 3000;
// const prisma = require('./lib/prisma');
// const logger = require('./utils/logger');

// async function startServer() {
//   try {
//     await prisma.$connect();
//     logger.info('✅ Database connected successfully');

//     app.listen(port, () => {
//       logger.info(`Server running on port ${port}`);
//     });
//   } catch (error) {
//     logger.error('❌ Failed to start server:', error);
//     process.exit(1);
//   }
// }

// startServer();

// process.on('SIGINT', async () => {
//   await prisma.$disconnect();
//   process.exit(0);
// });

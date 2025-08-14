const logger = {
  info: message => {
    const timeStamp = new Date().toISOString();
    console.log(`[${timeStamp}] [INFO] ${message}`);
  },

  error: (message, error = null) => {
    const timeStamp = new Date().toISOString();
    console.error(`[${timeStamp}] [ERROR] ${message}`);
    if (error) {
      console.error(error);
    }
  },

  warn: message => {
    const timeStamp = new Date().toISOString();
    console.warn(`[${timeStamp}] [WARN] ${message}`);
  },

  debug: message => {
    const timeStamp = new Date().toISOString();
    console.log(`[${timeStamp}] [DEBUG] ${message}`);
  },
};

module.exports = logger;

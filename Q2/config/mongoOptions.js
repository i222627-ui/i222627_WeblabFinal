// Fixes SSL/TLS errors on some Windows and university networks
const mongoOptions = {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  autoSelectFamily: false,
  maxPoolSize: 5,
  retryWrites: true,
};

module.exports = mongoOptions;

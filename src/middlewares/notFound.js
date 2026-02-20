const AppError = require("../utils/AppError");

/**
 * 404 Not Found handler
 */
const notFound = (req, res, next) => {
  const message = `Route ${req.originalUrl} not found`;
  next(new AppError(message, 404));
};

module.exports = notFound;

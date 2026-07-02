// Handles requests to undefined routes
const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Centralized error handler - catches errors passed via next(error)
// or thrown inside async route handlers wrapped with express-async-handler
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = 'Something went wrong. Please try again.';

  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'The requested task could not be found.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Please provide valid task details.';
  } else if (err.code === 11000) {
    statusCode = 400;
    message = 'This task could not be saved because it already exists.';
  } else if (statusCode === 404) {
    message = 'The requested task could not be found.';
  } else if (statusCode === 400) {
    message = 'Please provide valid task details.';
  } else if (statusCode >= 500) {
    message = 'Something went wrong. Please try again.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = { notFound, errorHandler };

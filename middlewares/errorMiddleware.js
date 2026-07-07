module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Handle Mongoose Duplicate Key Errors (e.g. trying to create a category that already exists)
  if (err.code === 11000) {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = `${Object.keys(err.keyValue)} already exists.`;
  }

  // Handle Mongoose Validation Errors
  if (err.name === 'ValidationError') {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = Object.values(err.errors).map(el => el.message).join(', ');
  }

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message
  });
};
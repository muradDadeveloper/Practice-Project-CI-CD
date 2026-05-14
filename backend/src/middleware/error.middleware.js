// CI/CD Role: Captures unhandled backend exceptions to gracefully report failures during automated test runs and live monitoring.
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

module.exports = { errorHandler };

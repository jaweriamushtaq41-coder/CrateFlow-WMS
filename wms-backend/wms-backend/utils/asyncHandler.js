// Wraps async route handlers so any error automatically goes to
// the error middleware, instead of needing try/catch everywhere.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;

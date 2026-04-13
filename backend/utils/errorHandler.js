/**
 * Simple error response sender
 */
export const sendError = (res, status, message) => {
  res.status(status).json({ message });
};

/**
 * Global error handler middleware
 */
export const errorHandler = (error, req, res, next) => {
  const status = res.statusCode === 200 ? 500 : res.statusCode;
  const message = error.message || 'Server error';
  res.status(status).json({ message });
};

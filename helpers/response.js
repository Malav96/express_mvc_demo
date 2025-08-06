function successResponse(res, message, data = {}) {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
}

function errorResponse(res, message, error = null, statusCode = 400) {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
}

module.exports = {
  successResponse: successResponse,
  errorResponse: errorResponse
};
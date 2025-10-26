const asyncHandler = (requestHandler) => async (req, res, next) => {
  try {
    await requestHandler(req, res, next);
  } catch (error) {
    // Pick statusCode if available, otherwise default 500
    const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || "Something went wrong",
      error: error.code || null // e.g. "ENOENT"
    });
  }
};

export { asyncHandler };




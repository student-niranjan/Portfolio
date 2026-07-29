class ApiError extends Error {
  constructor(
    statusCode,
    message = "error",
    errors = [],
    stack = ""
  ) {
    super(message); // Pass message to parent Error class

    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;
    this.success = false;
    this.data = null; // you wrote 'date', I corrected to 'data'

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;
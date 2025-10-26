class Apierror extends Error {
  constructor(
    statusCode,
    message = "Something went wrong",
    errors = [],
    stack = ""
  ) {
    super(message);

    this.statusCode = statusCode;  // ✅ Save it
    this.message = message;
    this.data = null;
    this.success = false;          // ✅ fix spelling
    this.errors = errors;          // ✅ assign correctly

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { Apierror };

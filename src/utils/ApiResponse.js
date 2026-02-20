const { HTTP_STATUS } = require("./constants");

/**
 * Standard API response formatter
 */
class ApiResponse {
  /**
   * Success response
   */
  static success(res, data, message = "Success", statusCode = HTTP_STATUS.OK) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  /**
   * Created response
   */
  static created(res, data, message = "Resource created") {
    return res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message,
      data,
    });
  }

  /**
   * Error response
   */
  static error(
    res,
    message = "Error",
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    errors = null,
  ) {
    const response = {
      success: false,
      message,
    };

    if (errors) {
      response.errors = errors;
    }

    return res.status(statusCode).json(response);
  }

  /**
   * Paginated response
   */
  static paginated(res, data, pagination, message = "Success") {
    return res.status(HTTP_STATUS.OK).json({
      success: true,
      message,
      data,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total: pagination.total,
        totalPages: Math.ceil(pagination.total / pagination.limit),
      },
    });
  }
}

module.exports = ApiResponse;

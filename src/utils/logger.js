/**
 * Logger utility for consistent logging across the application
 */
class Logger {
  static info(message, meta = {}) {
    console.log(`ℹ️  [INFO] ${new Date().toISOString()} - ${message}`, meta);
  }

  static error(message, error = {}) {
    console.error(`❌ [ERROR] ${new Date().toISOString()} - ${message}`, {
      error: error.message,
      stack: error.stack,
    });
  }

  static warn(message, meta = {}) {
    console.warn(`⚠️  [WARN] ${new Date().toISOString()} - ${message}`, meta);
  }

  static debug(message, meta = {}) {
    if (process.env.NODE_ENV === "development") {
      console.debug(
        `🐛 [DEBUG] ${new Date().toISOString()} - ${message}`,
        meta,
      );
    }
  }

  static success(message, meta = {}) {
    console.log(`✅ [SUCCESS] ${new Date().toISOString()} - ${message}`, meta);
  }
}

module.exports = Logger;

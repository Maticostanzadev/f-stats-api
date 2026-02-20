require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const { sequelize } = require("../models");
const { Logger } = require("./utils");
const errorHandler = require("./middlewares/errorHandler");
const notFound = require("./middlewares/notFound");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || "/api/v1";

// Security Middlewares
app.use(helmet()); // Security headers
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "*",
    credentials: true,
  }),
);

// Body parsing middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Compression middleware
app.use(compression());

// Logging middleware (only in development)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Request logging middleware
app.use((req, res, next) => {
  Logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get("user-agent"),
  });
  next();
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Football Stats API is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "⚽ Welcome to Football Stats API",
    version: "1.0.0",
    documentation: `${req.protocol}://${req.get("host")}${API_PREFIX}/docs`,
  });
});

// API Routes
app.use(API_PREFIX, routes);

// 404 handler - must be after all routes
app.use(notFound);

// Global error handler - must be last
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    Logger.success("Database connection established successfully");

    app.listen(PORT, () => {
      Logger.success(`Server running on port ${PORT}`);
      Logger.info(`Health check: http://localhost:${PORT}/health`);
      Logger.info(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    Logger.error("Unable to connect to the database", error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on("SIGTERM", async () => {
  Logger.info("SIGTERM signal received: closing HTTP server");
  await sequelize.close();
  process.exit(0);
});

process.on("SIGINT", async () => {
  Logger.info("SIGINT signal received: closing HTTP server");
  await sequelize.close();
  process.exit(0);
});

startServer();

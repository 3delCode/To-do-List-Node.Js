// server.js - Main server file for Task Manager API
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");
const { testConnection } = require("./config/db");
const tablePrinter = require("./utils/tablePrinter");

const app = express();
const PORT = process.env.PORT || 5000;

// =============================================
// Middleware
// =============================================

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const responseTime = Date.now() - start;
    tablePrinter.printRequest(req, res.statusCode, responseTime);
  });
  next();
});

// CORS middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =============================================
// Routes
// =============================================

// Task routes
app.use("/api/tasks", taskRoutes);

// Root route
app.get("/", (req, res) => {
  // Sample data for welcome page
  const sampleTasks = [
    {
      id: 1,
      title: "Complete project setup",
      status: "completed",
      created_at: new Date(),
    },
    {
      id: 2,
      title: "Design database schema",
      status: "completed",
      created_at: new Date(),
    },
    {
      id: 3,
      title: "Build REST API endpoints",
      status: "pending",
      created_at: new Date(),
    },
  ];

  // Print welcome message
  tablePrinter.printSuccess("Welcome to Task Manager API");
  tablePrinter.printTasks(sampleTasks, "📋 Sample Tasks");

  res.status(200).json({
    success: true,
    message: `Welcome to Task Manager API On ${PORT} ✅`,
    version: "1.0.0",
    endpoints: {
      tasks: "/api/tasks",
      taskById: "/api/tasks/:id",
      tasksByStatus: "/api/tasks/status/:status",
    },
  });
});

// API Info route
app.get("/api/info", (req, res) => {
  const dbStatus = global.dbConnected ? "Connected" : "Disconnected";

  tablePrinter.printInfo("Server Information Requested");

  res.status(200).json({
    success: true,
    data: {
      server: {
        url: `http://localhost:${PORT}`,
        port: PORT,
        environment: process.env.NODE_ENV || "development",
        uptime: `${Math.floor(process.uptime())} seconds`,
      },
      database: {
        name: process.env.DB_NAME || "task_manager_db",
        host: process.env.DB_HOST || "localhost",
        status: dbStatus,
      },
      system: {
        nodeVersion: process.version,
        platform: process.platform,
        architecture: process.arch,
        memoryUsage: process.memoryUsage(),
      },
    },
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

// =============================================
// 404 Handler
// =============================================
app.use("*path", (req, res) => {
  tablePrinter.printWarning(`Route not found: ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// =============================================
// Error Handling Middleware
// =============================================
app.use(errorHandler);

// =============================================
// Start Server
// =============================================
const startServer = async () => {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    global.dbConnected = dbConnected; // Store for API info route

    // Print server start banner
    tablePrinter.printServerStart(PORT, dbConnected);

    // Define available routes
    const routes = [
      ["GET", "/", "Welcome page with sample tasks"],
      ["GET", "/api/info", "Server information"],
      ["GET", "/health", "Health check"],
      ["GET", "/api/tasks", "Get all tasks"],
      ["POST", "/api/tasks", "Create new task"],
      ["GET", "/api/tasks/:id", "Get task by ID"],
      ["PUT", "/api/tasks/:id", "Update task status"],
      ["DELETE", "/api/tasks/:id", "Delete task"],
      ["GET", "/api/tasks/status/:status", "Get tasks by status"],
    ];

    // Print routes table
    const headers = ["Method", "Endpoint", "Description"];
    tablePrinter.printTable(headers, routes, "📌 Available Routes");

    // Start listening
    app.listen(PORT, () => {
      tablePrinter.printSuccess(`Server is listening on port ${PORT}`);
      console.log(
        `\n📱 Frontend URL: ${process.env.FRONTEND_URL || "http://localhost:5173"}`,
      );
    });
  } catch (error) {
    tablePrinter.printError("Failed to start server: " + error.message);
    process.exit(1);
  }
};

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
});

// Start the server
startServer();

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import swaggerUi from "swagger-ui-express";
import createSwaggerSpec from "./docs/swagger.js";

const app = express();

// record start time
const serverStartTime = Date.now();

// Middleware
app.use(express.json());

// Enable CORS (allow all origins for now)
app.use(cors({ origin: "*" }));

// Mount auth routes (if present)
if (authRoutes) {
  app.use("/api/auth", authRoutes);
}

// Hello / uptime route
app.get("/api/hello", (req, res) => {
  const uptimeSeconds = process.uptime();
  const startedAt = new Date(serverStartTime).toISOString();
  const mem = process.memoryUsage();
  const uptimeHuman = new Date(uptimeSeconds * 1000).toISOString().substr(11, 8); // HH:MM:SS

  res.json({
    message: "Hello! दीपावली की हार्दिक शुभकामनाएं 🪔 Vibhu",
    uptime_seconds: Number(uptimeSeconds.toFixed(2)),
    uptime: uptimeHuman,
    started_at: startedAt,
    node_version: process.version,
    memory_rss_bytes: mem.rss
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy 🚀" });
});

// Swagger setup
// Enable swagger in all environments but allow overriding base URL via SWAGGER_BASE_URL.
// To disable swagger in production set SWAGGER_ENABLED=false in env.
const swaggerEnabled = process.env.SWAGGER_ENABLED !== "false";
if (swaggerEnabled) {
  const defaultBase = process.env.SWAGGER_BASE_URL || (process.env.NODE_ENV === "production" ? "https://api.example.com" : "http://localhost:5000");
  const swaggerSpec = createSwaggerSpec({ baseUrl: defaultBase, title: process.env.SWAGGER_TITLE || "Backend-Auth API", version: process.env.npm_package_version || "1.0.0" });
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Listen
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;

export function createSwaggerSpec({
  baseUrl = "http://localhost:5000",
  prodUrl = "https://extension-api.crysomedia.com",
  title = "Backend-Auth API",
  version = "1.0.0"
} = {}) {
  return {
    openapi: "3.0.0",
    info: {
      title,
      version,
      description: "API documentation for Backend-Auth",
    },
    servers: [
      { url: baseUrl, description: "Local / Development server" },
      { url: prodUrl, description: "Production server" }
    ],
    paths: {
      "/api/hello": {
        get: {
          summary: "Hello / Uptime",
          description: "Returns a friendly greeting and server uptime information.",
          responses: {
            "200": {
              description: "Uptime and basic server info",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      uptime_seconds: { type: "number" },
                      uptime: { type: "string" },
                      started_at: { type: "string", format: "date-time" },
                      node_version: { type: "string" },
                      memory_rss_bytes: { type: "number" }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/health": {
        get: {
          summary: "Health check",
          responses: {
            "200": {
              description: "Server is healthy",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      status: { type: "string" },
                      message: { type: "string" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };
}

export default createSwaggerSpec;

const express = require("express");
const cors = require("cors");
const { PORT, NODE_ENV, allowedOrigins } = require("./config/env");
const userRoutes = require("./routes/userRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error("Not allowed by CORS policy.");
      err.statusCode = 403;
      return callback(err);
    }
  })
);

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    environment: NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

app.use("/api/users", userRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`User REST API running on http://localhost:${PORT} (${NODE_ENV})`);
});

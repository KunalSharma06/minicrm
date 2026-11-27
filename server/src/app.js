const express = require("express");
const cors = require("cors");
const path = require("path");

const routes = require("./routes");
const requestLogger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(requestLogger);
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json({ limit: "5mb" }));

// Backend API routes
app.use("/api", routes);
const frontendPath = path.join(__dirname, "../../server/dist");


app.use(express.static(frontendPath));

app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;

"use strict";

require("dotenv/config");

const fs = require("fs");
const http = require("http");
const path = require("path");
const express = require("express");
const logger = require("morgan");
const cookieParser = require("cookie-parser");
const compression = require("compression");
const helmet = require("helmet");
const session = require("express-session");

const config = require("./config.json");
const router = require("./routes/index");

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const port = process.env.PORT || config.http_port;

if (isProduction) {
  app.use(helmet({ contentSecurityPolicy: false }));
  app.disable("x-powered-by");
  app.use(logger("combined"));
  app.set("trust proxy", 1);
} else if (process.env.NODE_ENV !== "test") {
  app.use(logger("dev"));
}

app.use(compression());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));
app.use(cookieParser());

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "keyboard cat",
  saveUninitialized: false,
  resave: false,
  cookie: {
    httpOnly: true,
    secure: isProduction,
  },
};

if (process.env.REDIS_URL) {
  const { RedisStore } = require("connect-redis");
  const { createClient } = require("redis");
  const redisClient = createClient({ url: process.env.REDIS_URL });
  redisClient.connect().catch((err) => console.error("Redis connection error:", err));
  sessionOptions.store = new RedisStore({ client: redisClient });
}

app.use(session(sessionOptions));

// API router
app.use("/api/v1", router);

if (isProduction) {
  const distPath = path.resolve(__dirname, "../frontend/dist/prod");
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (_, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
} else {
  app.get("*", (req, res) => {
    res.status(404).send(`Api not exist for ${req.url}`);
  });
}

module.exports = app;

if (require.main === module) {
  const server = http.createServer(app);
  server.listen(port, (error) => {
    if (error) {
      console.error(`\n${error}`);
      server.close();
      process.exit(1);
    }
    if (isProduction) {
      console.info(
        `\nExpress: Listening on port ${port}, open up http://localhost:${port}/ in your browser!\n`
      );
    } else {
      console.info(`\nExpress: Serve api on http://localhost:${port}/\n`);
    }
  });

  const stopHandler = (signal) => {
    console.error(`\nExit process in responding to ${signal}`);
    server.close();
    process.exit(0);
  };

  process.on("SIGTERM", () => stopHandler("SIGTERM"));
  process.on("SIGINT", () => stopHandler("SIGINT"));
  process.on("SIGHUP", () => stopHandler("SIGHUP"));
}

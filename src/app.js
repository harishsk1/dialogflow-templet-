import express from "express";
import bodyParser from "body-parser";
import { errorHandler } from "./middlewares/error.middlewares.js";
import helmet from "helmet";
import healthcheckRouter from "./routes/healthcheck.routes.js";
import webhookRouter from "./routes/webhook.routes.js";
import morganMiddleware from "./logger/morgan.logger.js";

const app = express();

app.use(morganMiddleware);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(helmet());

// api routes
app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/webhook", webhookRouter);

// common error handling middleware
app.use(errorHandler);

export { app };

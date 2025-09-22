import express from "express";
import { webhookController } from "../controllers/webhook.controller.js";
import { v3RequestValidator } from "../validations/webhook/request.validation.js";
const routes = express.Router({ mergeParams: true });

export default () => {
  routes.post("/", v3RequestValidator, webhookController);
  return routes;
};

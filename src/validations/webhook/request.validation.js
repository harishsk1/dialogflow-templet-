import Ajv from "ajv";
import ValidationError from "./validationError.js";
const cxRequestV3Schema = await import("./schemas/cx-request-v3.json", {
  with: { type: "json" },
});

import { DialogflowResponse } from "../../utils/DialogflowResponse.js";

const ajv = new Ajv({ allErrors: true });
const validateV3Request = ajv.compile(cxRequestV3Schema);

export const v3RequestValidator = (req, res, next) => {
  try {
    if (!validateV3Request(req.body)) {
      throw new ValidationError(validateV3Request.errors);
    }
    next();
  } catch (error) {
    // Send structured Dialogflow CX response for errors
    return res.json(
      new DialogflowResponse()
        .setText(error?.message || "Validation error")
        .build()
    );
  }
};

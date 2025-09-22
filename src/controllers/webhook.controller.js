import { DialogflowResponse } from "../utils/DialogflowResponse.js";
import { getAddress } from "./externalApiCall.controller.js";
const webhookController = async (req, res) => {
  const tag = req.body.fulfillmentInfo?.tag;

  if (!tag) {
    return res.json(
      new DialogflowResponse().setText("No tag found in request.").build()
    );
  }

  const mapper = {
    getAddress: getAddress,
  };
  const tagFunction = mapper[tag];
  if (tagFunction) {
    return tagFunction(req, res);
  }

  return res.json(
    new DialogflowResponse()
      .setText("Sorry, I don't recognize that action.")
      .build()
  );
};

export { webhookController };

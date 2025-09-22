import { DialogflowResponse } from "../utils/DialogflowResponse.js";

const healthcheck = async (req, res) => {
  return res
    .status(200)
    .json(new DialogflowResponse().setText("Health check passed").build());
};

export { healthcheck };

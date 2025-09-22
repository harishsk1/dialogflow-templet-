import axios from "axios";
import { DialogflowResponse } from "../utils/DialogflowResponse.js";

const getAddress = async (req, res) => {
  const userId = req.body.sessionInfo?.parameters?.userId; // 👈 userId comes from DF

  const apiResponse = await axios.post(
    `https://api.postalpincode.in/pincode/${userId}`,
    {
      userId,
    }
  );

  return res.json(new DialogflowResponse().setText(apiResponse.data).build());
};

export { getAddress };

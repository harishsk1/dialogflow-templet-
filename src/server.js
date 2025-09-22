import { app } from "./app.js";
import logger from "./logger/winston.logger.js";

app.listen(3000, () => {
  logger.info("Server is running on port 3000");
});

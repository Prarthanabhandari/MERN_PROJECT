import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" });

import app from "./app.js";
import { dbConnection } from "./database/dbConnection.js";

// CONNECT DATABASE HERE (after dotenv loads)
dbConnection();

app.listen(process.env.PORT, () => {
  console.log(`SERVER HAS STARTED AT PORT ${process.env.PORT}`);
});
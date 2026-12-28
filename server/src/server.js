import "dotenv/config"; // hamesha sab se pehli line
import app from "./app.js";
import { connectDatabase } from "./config/database.js";


try {
  await connectDatabase();
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Server running on port ${port}`));
} catch (error) {
  console.error("Startup failed:", error.message);
  process.exit(1);
}
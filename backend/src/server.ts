import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

// Server configuration
const PORT = Number(process.env.PORT) || 3000;

// Start HTTP server
const startServer = async (): Promise<void> => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is Running on port :${PORT}`);
  });
};
//Initialize the aplication
startServer();

import express, { type Request, type Response } from "express";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import logger from "./middlewares/logger.middleware.js";
import notFound from "./middlewares/notFound.middleware.js";

// Initialize Express application
const app = express();

//Global Middleware
//1- Logger middleware
app.use(logger);
//2-Parse incoming Json rerquests
app.use(express.json());

//3- Health check endpoint
app.get("/", (_req: Request, res: Response) => {
  res.send("Hello World!");
});
//API Routes

// 4- Not Found Middleware
app.use(notFound);
// 5- Global Error Handler
app.use(errorHandler);

export default app;

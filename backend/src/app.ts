import express, { type Request, type Response } from "express";

// Initialize Express application
const app = express();

//Global Middleware
app.use(express.json());


// Health check endpoint
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

export default app;
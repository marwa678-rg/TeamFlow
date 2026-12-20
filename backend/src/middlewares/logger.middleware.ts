import type { NextFunction, Request, Response } from "express";


const logger = (
  _req:Request,
  res:Response,
  next:NextFunction
):void=>{
const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;

    console.log({
      method: _req.method,
      url: _req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
    });
  });

  next();
};

export default logger;

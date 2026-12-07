import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const loggerMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const log = `\n Method: ${req.method} || URL: ${req.url} || date: ${Date.now()}\n`;
  fs.appendFile("logger.txt", log, (error) => {
    // console.log(error);
  });
  next();
};

export default loggerMiddleware;

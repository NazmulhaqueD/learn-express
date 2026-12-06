import type { Response } from "express";

export const sendResponse = (
  res: Response,
  success: boolean,
  statusCode: number,
  message: string,
  data?: any,
) => {
  res.status(statusCode).json({
    success: success,
    message: message,
    data: data,
  });
};

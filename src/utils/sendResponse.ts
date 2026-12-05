import type { Response } from "express";

export const sendResponse = (
  res: Response,
  success: boolean,
  statusCode: number,
  message: string,
  data?: any,
) => {
  res.status(201).json({
    success: true,
    message: "You are registered successfully!",
    data: data,
  });
};

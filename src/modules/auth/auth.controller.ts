import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { authService } from "./auth.service";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);
    sendResponse(res, true, 200, "User login successfully", result);
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

export const authController = { loginUser };

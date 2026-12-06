import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { profileService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileIntoDB(req.body);
    sendResponse(
      res,
      true,
      201,
      "Profile created successfully!",
      result.rows[0],
    );
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

export const profileController = {
  createProfile,
};

import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { userService } from "./user.service";

// * Create user for register
const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    const data = result.rows[0];
    sendResponse(res, true, 201, "You are registered successfully!", data);
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

// * Get All users
const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB();
    if (result.rows.length) {
      sendResponse(
        res,
        true,
        200,
        "Users retrieved successfully!",
        result.rows,
      );
    } else {
      sendResponse(res, false, 404, "User not found");
    }
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

// * Get single user
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);
    if (result.rows.length) {
      sendResponse(
        res,
        true,
        200,
        "Users retrieved successfully!",
        result.rows[0],
      );
    } else {
      sendResponse(res, false, 404, "User not found");
    }
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

// * Update User
const updateUser = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    const { id } = req.params;
    const result = await userService.updateUserFromDb(body, id as string);

    sendResponse(
      res,
      true,
      200,
      "User data updated successfully!",
      result.rows[0],
    );
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserFromDB(id as string);

    if (result.rowCount === 0) {
      sendResponse(res, false, 404, "User not found");
    }

    sendResponse(
      res,
      true,
      200,
      "User data deleted successfully!",
      result.rows[0],
    );
  } catch (error: any) {
    sendResponse(res, false, 500, error.message, error);
  }
};

export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};

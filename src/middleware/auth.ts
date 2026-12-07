import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { Role } from "../types";
import { sendResponse } from "../utils/sendResponse";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // * Check token exists or not
      const token = req.headers.authorization;
      if (!token) {
        return sendResponse(res, false, 401, "Unauthorized access");
      }

      // * Verify token
      const decode = jwt.verify(
        token as string,
        config.access_secrete,
      ) as JwtPayload;

      // * Check user exists or not
      const userResponse = await pool.query(
        `
    SELECT * FROM users WHERE email=$1
    `,
        [decode.email],
      );
      const user = userResponse.rows[0];

      if (!user) {
        return sendResponse(res, false, 404, "User not found!");
      }

      //   * Check status
      if (!user.is_active) {
        return sendResponse(res, false, 403, "Forbidden!");
      }

      if (roles.length && !roles.includes(user.role)) {
        return sendResponse(res, false, 401, "Unauthorized access!");
      }

      req.user = decode;
      console.log(req.user);
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;

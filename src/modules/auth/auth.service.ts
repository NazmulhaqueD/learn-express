import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  // check user exists??
  // check for password match??
  // check for status
  // generate token

  const { email, password } = payload;
  //   * Check user exists or not
  const userResponse = await pool.query(
    `
        SELECT * FROM users WHERE email=$1
        `,
    [email],
  );
  const user = userResponse.rows[0];
  if (!user) {
    throw new Error("Invalid credential!!");
  }

  // * Check password match or not
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    throw new Error("Your password is incorrect!!");
  }

  //   * Check status
  if (!user.is_active) {
    throw new Error("Your account has been blocked!!");
  }

  //   * Generate payload and accessToken
  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(jwtPayload, config.access_secrete as string, {
    expiresIn: "1d",
  });

  delete user.password;
  return { accessToken, user };
};

export const authService = { loginUserIntoDB };

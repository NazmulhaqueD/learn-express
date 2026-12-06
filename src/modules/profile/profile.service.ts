import { pool } from "../../db";
import type { IProfile } from "./profile.interface";

const createProfileIntoDB = async (payload: IProfile) => {
  const { user_id, bio, address, phone, gender } = payload;
  const userData = await pool.query(
    `
      SELECT * FROM users WHERE id=$1
      `,
    [user_id],
  );

  if (userData.rowCount === 0) {
    throw new Error("User not exists");
  }

  const result = await pool.query(
    `
    INSERT INTO profile(user_id,bio,address,phone,gender) VALUES($1,$2,$3,$4,$5) RETURNING *
    `,
    [user_id, bio, address, phone, gender],
  );
  return result;
};

export const profileService = {
  createProfileIntoDB,
};

import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const config = {
  database_url: process.env.DATABASE_URL,
  port: Number(process.env.PORT),
};

export default config;

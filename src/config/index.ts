import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const config = {
  database_url: process.env.DATABASE_URL,
  port: Number(process.env.PORT),
  access_secrete: process.env.ACCESS_SECRETE as string,
};

export default config;

import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 3000,
  CLIENT_ID: process.env.DERIV_CLIENT_ID,
  REDIRECT_URI: process.env.DERIV_REDIRECT_URI,
  SESSION_SECRET: process.env.SESSION_SECRET,
  FRONTEND_URL: process.env.FRONTEND_URL,
  NODE_ENV: process.env.NODE_ENV || "development"
};
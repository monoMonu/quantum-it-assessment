import { config } from 'dotenv'

config();

export const NODE_ENV = process.env.NODE_ENV;
export const DB_URL = process.env.DB_URL;
export const PORT = process.env.PORT;
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || '';
export const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || '';
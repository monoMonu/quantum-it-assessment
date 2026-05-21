import { Request } from "express";
import { IUser } from "../models/User.schema";

export type AuthRequest = Request & { user?: IUser }
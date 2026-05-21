import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
import User, { IUser } from "../models/User.schema";
import { ACCESS_TOKEN_SECRET } from "../lib/config";
import ApiError from "../lib/ApiError";
import { AuthRequest } from "../lib/types";

const verifyToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace('Bearer ', '');
    if (!token) 
      throw new ApiError("Unauthorized request", 401);

    const decodedToken = jwt.verify(token, ACCESS_TOKEN_SECRET) as IUser;
    const user = await User.findById(decodedToken?._id).select("-password");
    if(!user) 
      throw new ApiError("Invalid access token", 401);

    req.user = user;
    next();

  } catch (error) {
    next(error);
  }
}

export default verifyToken;
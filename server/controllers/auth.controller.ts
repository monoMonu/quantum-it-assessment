import { NextFunction, Request, Response } from "express";
import { z } from 'zod'
import User from "../models/User.schema";
import bcrypt from "bcryptjs";
import ApiError from "../lib/ApiError";
import { Types } from "mongoose";
import jwt from 'jsonwebtoken'
import { ACCESS_TOKEN_EXPIRY, ACCESS_TOKEN_SECRET, NODE_ENV } from "../lib/config";
import { AuthRequest } from "../lib/types";

const signupSchema = z.object({
  email: z.email(),
  name: z.string().min(2),
  password: z.string().min(8),
  dob: z.preprocess((arg) => {
    if (typeof arg === 'string' || arg instanceof Date) return new Date(arg as any)
    return arg
  }, z.date())
})

const signinSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export default class AuthController {

  generateAccessToken = async (id: Types.ObjectId) => {
    const user =  await User.findById(id).select('-password');
    if(!user) {
      throw new ApiError("User doesn't exist", 404);
    }
    const accessToken = jwt.sign(
        {
          _id: user._id,
          email: user.email,
          name: user.name,
        },
        ACCESS_TOKEN_SECRET,
        {
          expiresIn: ACCESS_TOKEN_EXPIRY as jwt.SignOptions['expiresIn']
        }
    )

    return accessToken
  }

  signup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validation = signupSchema.safeParse(req.body);
      if(!validation.success) {
        return res.status(400).json({
          message: `Input validation failed.`,
          error: validation.error.issues
        })
      }

      const data = validation.data;

      const user = await User.create(data);
      if(!user) {
        throw new ApiError("Failed to create user.", 400);
      }

      const safeUser = await User.findById(user._id).select("-password");

      const token = await this.generateAccessToken(user._id);

      res.cookie('accessToken', token, {
        httpOnly: true,
        secure: NODE_ENV=="development" ? false : true
      });

      return res.status(201).json({
        message: "Signed up successfully.",
        data: safeUser,
        token
      });
    } catch (error) {
      next(error)
    }
  };
  
  signin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validation = signinSchema.safeParse(req.body);

      if(!validation.success) {
        return res.status(400).json({
          message: `Input validation failed.`,
          error: validation.error.issues
        })
      }
  
      const data = validation.data;
  
      const existingUser = await User.findOne({ email: data.email }).select('+password');
      if(!existingUser) {
        throw new ApiError("User with this email doesn't exist.", 404);
      }

      const validPassword = await bcrypt.compare(data.password, existingUser.password);
      if(!validPassword) {
        throw new ApiError("Invalid password.", 401); 
      }

      const user = await User.findById(existingUser._id).select("-password")

      const token = await this.generateAccessToken(existingUser._id);

      res.cookie('accessToken', token, {
        httpOnly: true,
        secure: NODE_ENV=="development" ? false : true
      });

      return res.status(201).json({
        message: "Signed in successfully.",
        data: user,
        token
      });
    } catch (error) {
      next(error)
    }
  };

  logout = (req: Request, res: Response) => {
    res.clearCookie('accessToken');
    return res.status(200).json({ message: 'Logged out successfully' });
  }

  getUserDetails = (req: AuthRequest, res: Response) => {
    return res
    .status(200)
    .json({
      message: "User details fetched succesfully",
      data: req?.user
    })
  }
}
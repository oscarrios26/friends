import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Post from "../models/post.js";
import crypto from "crypto";
import nodemailer from "nodemailer"
import dotenv from 'dotenv'
import type { Request, Response } from "express";
import mongoose, { Types } from "mongoose";
dotenv.config()

const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);


interface Bio {
  gender: string | '';
  relationship_status: string | '';
  country: string | '';
  state: string | '';
  city: string | '';
  key: string | '';
}

const initialValues: Bio = {
  gender: '',
  relationship_status: '',
  country: '',
  state: '',
  city: '',
  key: '',
}

interface UserPayload {
  _id: string;
  first_name: string;
  last_name: string;
  birthday: string;
  email: string;
  roles?: string[];
  following: (string | Types.ObjectId)[];
  bio: Bio
}



const generateAccessToken = (user: UserPayload): string => {
  return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET!, { expiresIn: '30m' });
};

const generateRefreshToken = (user: UserPayload): string => {
  const userId = user._id || user._id.toString();
  return jwt.sign({ _id: userId }, process.env.REFRESH_TOKEN_SECRET!, { expiresIn: '7d' });
};

const setRefreshTokenCookie = (res: Response, token: string) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const signUp = async (req: Request, res: Response) => {
  try {
    const { email, password, first_name, last_name, birthday } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    const saltRounds = parseInt(process.env.SALT_ROUNDS as string);
    const password_digest = await bcrypt.hash(password, saltRounds);

    const user = new User({
      email,
      password_digest,
      first_name,
      last_name,
      birthday,
      following: [],
      followed: [],
      bio: { ...initialValues }
    });

    const defaultUserId = process.env.DEFAULT_USER_ID || process.env.DEVELOPMENT_DEFAULT_USER_ID
    const defaultUser = await User.findById(defaultUserId);

    if (defaultUser) {
      user.following.push(defaultUser._id);
      await User.findByIdAndUpdate(defaultUserId, {
        $push: {
          followed: user._id
        }
      });
    }

    const payload: UserPayload = {
      _id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      birthday: user.birthday,
      email: user.email,
      roles: user.roles,
      following: user.following,
      bio: user.bio as Bio
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refresh_token = refreshToken;
    await user.save();

    setRefreshTokenCookie(res, refreshToken);
    res.status(201).json({ accessToken });
  } catch (error: unknown) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const signIn = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email }).select(
      "email password_digest first_name last_name birthday following bio"
    );

    if (!user) {
      res.status(404).send("User not found");
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_digest);
    if (!isPasswordValid) {
      res.status(401).json({ error: "Invalid Credentials" });
      return;
    }

    const payload: UserPayload = {
      _id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      birthday: user.birthday,
      email: user.email,
      following: user.following,
      bio: user.bio as Bio,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refresh_token = refreshToken;
    await user.save();

    setRefreshTokenCookie(res, refreshToken);
    res.status(200).json({ accessToken });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const refreshTokens = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      res.status(401).json({ error: "Refresh token missing" });
      return;
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!) as { _id: string };

    const user = await User.findById(decoded._id);
    if (!user || user.refresh_token !== refreshToken) {
      res.status(403).json({ error: "Invalid or revoked refresh token" });
      return;
    }

    const payload: UserPayload = {
      _id: user.id,
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      birthday: user.birthday || "",
      email: user.email || "",
      following: user.following,
      bio: user.bio as Bio
    };

    const newAccessToken = generateAccessToken(payload);
    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ error: "Token expired or altered" });
  }
};


export const verify = async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({ error: "Malformed authorization token" });
      return;
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET) as jwt.JwtPayload;

    const user = await User.findById(decoded._id).select(
      "email roles first_name last_name birthday following bio"
    );

    if (!user) {
      res.status(401).json({ error: "User no longer exists" });
      return;
    }

    const userPayload = {
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      birthday: user.birthday,
      email: user.email,
      following: user.following,
      bio: user.bio,
    };

    return res.status(200).json(userPayload);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: "Access token expired", code: "TOKEN_EXPIRED" });
    }
    if (err.name === "CastError") {
      return res.status(401).json({ error: "Invalid or altered access token" });
    }
    return res.status(500).json({ error: err.message });
  }
}

export const logout = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
      });
      return res.status(200).json({ message: "Successfully logged out" });
    }

    await User.findOneAndUpdate(
      { refresh_token: refreshToken },
      { $set: { refresh_token: '' } }
    );

    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    return res.status(200).json({ message: "Successfully logged out" });

  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};


export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};


export const getUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ error: "A valid user ID parameter must be provided." });
    }

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({ message: `User ${userId} does not exist!` });
    }

    return res.status(200).json(user);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ message: "User not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};

export const getFriendsPosts = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select("following").lean();

    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    const friendObjectIds = (user.following || [])
      .map((item: any) => (item?.user_id ? item.user_id.toString() : item.toString()))
      .filter((id: string) => Types.ObjectId.isValid(id))
      .map((id: string) => new Types.ObjectId(id));


    const friendsPosts = await Post.find({
      user: { $in: [user._id, ...friendObjectIds] },
    })
      .populate("user", "first_name last_name bio")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json(friendsPosts);
  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ message: "Invalid user ID!" });
    }

    return res.status(500).json({ error: err.message });
  }
};




export const updateBio = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ error: "A valid user ID parameter must be provided." });
    }

    const { gender, relationship_status, state, city, key } = req.body;

    const bioUpdateData = {
      gender,
      relationship_status,
      state,
      city,
      key
    };

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { bio: bioUpdateData } },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: `User ${userId} does not exist!` });
    }

    return res.status(200).json(updatedUser);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};


export const updateFollowing = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const { targetId } = req.body;

    if (!userId || !targetId) {
      return res.status(400).json({ error: "Both user ID and target ID parameters are required." });
    }

    if (userId === targetId) {
      return res.status(400).json({ error: "You cannot follow your own profile account." });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { following: targetId } },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: `User ${userId} does not exist!` });
    }

    const targetUser = await User.findByIdAndUpdate(
      targetId,
      { $addToSet: { followed: userId } },
      { new: true }
    );

    if (!targetUser) {
      await User.findByIdAndUpdate(userId, { $pull: { following: targetId } });
      return res.status(404).json({ error: `The target user to follow does not exist.` });
    }

    return res.status(200).json(updatedUser);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User parameters not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};


export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({ error: "A valid user ID parameter must be provided." });
    }

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    await User.updateMany(
      {},
      { $pull: { following: userId, followed: userId } }
    );

    await Post.deleteMany({ user_id: userId });

    return res.status(200).json({
      message: "User and all associated profile connections successfully deleted",
      id: userId
    });

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(500).json({ error: err.message });
  }
};


export const getUserSuggestions = async (req: Request, res: Response) => {
  try {
    const currentUserId = req.params.id;

    if (!currentUserId || typeof currentUserId !== 'string') {
      return res.status(400).json({ error: "A valid user ID parameter must be provided." });
    }

    const currentUser = await User.findById(currentUserId).select("following");
    if (!currentUser) {
      return res.status(404).json({ message: `User ${currentUserId} does not exist!` });
    }

    const excludedUserIds = [
      new mongoose.Types.ObjectId(currentUserId),
      ...currentUser.following
    ];

    const suggestions = await User.aggregate([
      {
        $match: {
          _id: { $nin: excludedUserIds }
        }
      },
      { $sample: { size: 9 } },
      {
        $project: {
          _id: 1,
          first_name: 1,
          last_name: 1,
          bio: 1,
          createdAt: 1
        }
      }
    ]);

    return res.status(200).json(suggestions);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User parameters not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};


export const getUserFriends = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ error: "A valid user ID parameter must be provided." });
    }
    const user = await User.findById(userId).populate({
      path: "following",
      select: "first_name last_name email bio"
    });

    if (!user) {
      return res.status(404).json({ message: `User ${userId} does not exist!` });
    }

    return res.status(200).json(user.following);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ message: "User not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};


export const getUserFriend = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const targetId = req.params.userId;

    if (!userId || !targetId) {
      return res.status(400).json({ error: "Both user ID and target ID parameters must be provided." });
    }

    const isFollowing = await User.exists({
      _id: `${userId}`,
      following: `${targetId}`,
    });

    return res.status(200).json(!!isFollowing);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ message: "User parameters not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};


export const getSearchUsers = async (req: Request, res: Response) => {
  try {
    const firstName = req.params.first;
    const lastName = req.params.last;
    const currentUserId = req.params.id;

    if (!firstName || !lastName || !currentUserId) {
      return res.status(400).json({ error: "First name, last name, and current user ID parameters are required." });
    }

    const users = await User.find({
      _id: { $ne: currentUserId },
      first_name: `${firstName}`,
      last_name: `${lastName}`
    }).select("first_name last_name email bio followed").lean();

    if (users.length === 0) {
      return res.status(200).json([]);
    }

    const updatedUsers = users.map((user) => {
      const isFollowedByMe = user.followed.some(
        (followerId) => String(followerId) === String(currentUserId)
      );

      return {
        ...user,
        following_status: isFollowedByMe,
        followed: undefined
      };
    });

    return res.status(200).json(updatedUsers);

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User or parameters not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};




const escapeRegExp = (str: string): string => {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getSearchBar = async (req: Request, res: Response) => {
  try {
    const firstParam = typeof req.query.first === "string" ? req.query.first : "";
    const lastParam = typeof req.query.last === "string" ? req.query.last : "";

    const query: Record<string, unknown> = {};

    if (firstParam.trim() !== "") {
      query.first_name = {
        $regex: new RegExp(`^${escapeRegExp(firstParam.trim())}`, "i"),
      };
    }

    if (lastParam.trim() !== "") {
      query.last_name = {
        $regex: new RegExp(`^${escapeRegExp(lastParam.trim())}`, "i"),
      };
    }

    if (Object.keys(query).length === 0) {
      return res.status(200).json([]);
    }

    const users = await User.find(query)
      .select("first_name last_name bio email")
      .limit(20)
      .lean();

    return res.status(200).json(users);
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};


export const createLink = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({ error: "A valid email address parameter must be provided." });
    }

    const token = crypto.randomBytes(20).toString("hex");

    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      { $set: { reset_token: token } },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ error: "No user found with that email address." });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "",
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: process.env.EMAIL_SECURE === "true",
      auth: {
        user: process.env.EMAIL_USER || "",
        pass: process.env.EMAIL_PASS || "",
      },
    });

    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const mailOptions = {
      from: process.env.EMAIL_USER || "",
      to: email,
      subject: "Password Reset Link Instructions",
      text: `You requested a password reset. Click the link to complete the setup: \n\n ${frontendUrl}/reset-password/${user._id}/${token}`
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      message: "Check your email for instructions on resetting your password"
    });

  } catch (error: unknown) {
    const err = error as Error;

    if (err.message.includes("auth")) {
      return res.status(500).json({ error: "Email provider configuration error. Please contact support." });
    }

    return res.status(500).json({ error: err.message });
  }
};


export const authResetLink = async (req: Request, res: Response) => {
  try {
    const { token, userId } = req.params;

    if (!token || !userId || typeof token !== "string" || typeof userId !== "string") {
      return res.status(400).json({ valid: false, error: "Invalid parameters provided." });
    }

    const user = await User.findById(userId).select("+reset_token");

    if (!user) {
      return res.status(404).json({ valid: false, error: "Invalid or expired link token." });
    }

    if (!user.reset_token || user.reset_token !== token) {
      return res.status(401).json({ valid: false, error: "Invalid or expired link token." });
    }

    return res.status(200).json({ valid: true });

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ valid: false, error: "Invalid link format." });
    }

    return res.status(500).json({ valid: false, error: err.message });
  }
};


export const resetPassword = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const { password } = req.body;
    if (!userId || !password || typeof userId !== "string") {
      return res.status(400).json({ error: "A valid user ID parameter and a new password are required." });
    }

    const saltRounds = Number(process.env.SALT_ROUNDS);
    const password_digest = await bcrypt.hash(password, saltRounds);

    const updatedUser = await User.findByIdAndUpdate(
      `${userId}`,
      {
        $set: {
          password_digest: password_digest,
          reset_token: ""
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User profile record not found" });
    }

    return res.status(200).json({ success: true, message: "Password successfully reset" });

  } catch (error: unknown) {
    const err = error as Error;

    if (err.name === "CastError") {
      return res.status(404).json({ error: "User not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};






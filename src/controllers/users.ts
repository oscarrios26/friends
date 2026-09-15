import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Post from "../models/post.js";
import ErrorLogs from "../models/errorLogs.js";
import random from "random-string-generator";
import nodemailer from "nodemailer"
import dotenv from 'dotenv'
import type { Request, Response } from "express";
import { Types } from 'mongoose';
dotenv.config()

const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);

interface UserPayload {
  _id: string;
  first_name: string;
  last_name: string;
  birthday: string;
  email: string;
  roles?: string[];
  following?: Following[] | null | undefined;
  bio?: bio | null | undefined;
}

interface bio {
  gender?: string;
  relationship_status?: string;
  country?: string;
  state?: string;
  city?: string;
  key?: string;
}

interface Following {
  user_id: string | null | undefined;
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

export const signUp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, first_name, last_name, birthday } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(409).json({ error: 'Email is already registered.' });
      return;
    }
    const password_digest = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS))

    const user = new User({
      email,
      password_digest,
      first_name,
      last_name,
      birthday,
    });
    if (user) {
      await user.save();

      const defaultUserId = process.env.DEFAULT_USER_ID || process.env.DEVELOPMENT_DEFAULT_USER_ID
      const defaultUser = await User.findById(defaultUserId);

      if (defaultUser) {
        user.following.push({ user_id: defaultUser.id });
        await user.save();
        await User.findByIdAndUpdate(defaultUserId, {
          $push: {
            followed: {
              user_id: user.id,
              first_name: user.first_name,
              last_name: user.last_name,
            }
          }
        });
      }

      const payload: UserPayload = {
        _id: user.id,
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        birthday: user.birthday || "",
        email: user.email || "",
        roles: user.roles,
        following: user.following && Array.isArray(user.following)
          ? user.following.map((f: any) => ({ user_id: f.user_id }))
          : undefined,
        bio: (user.bio || undefined) as bio | undefined,
      };

      const accessToken = generateAccessToken(payload);
      const refreshToken = generateRefreshToken(payload);

      user.refresh_token = refreshToken;
      await user.save();

      setRefreshTokenCookie(res, refreshToken);
      res.status(201).json({ accessToken });
    }
  } catch (error: unknown) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const signIn = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email }).select(
      "username email roles password_digest first_name last_name birthday following bio"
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
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      birthday: user.birthday || "",
      email: user.email || "",
      roles: user.roles,
      following: user.following && Array.isArray(user.following)
        ? user.following.map((f: any) => ({ user_id: f.user_id }))
        : undefined,
      bio: (user.bio || undefined) as bio | undefined,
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

export const refreshTokens = async (req: Request, res: Response): Promise<void> => {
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
      roles: user.roles,
      following: user.following && Array.isArray(user.following)
        ? user.following.map((f: any) => ({ user_id: f.user_id }))
        : undefined,
      bio: (user.bio || undefined) as bio | undefined,
    };

    const newAccessToken = generateAccessToken(payload);
    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ error: "Token expired or altered" });
  }
};


export const verify = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }
    const token = authHeader.split(" ")[1];

    if (token) {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as jwt.JwtPayload;
      const user = await User.findById(decoded._id).select(
        "username email roles password_digest first_name last_name birthday following bio"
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
        roles: user.roles,
        following: user.following,
        bio: user.bio,
      };

      res.status(200).json(userPayload);
    }
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === 'TokenExpiredError') {
      res.status(401).json({ error: "Access token expired", code: "TOKEN_EXPIRED" });
      return;
    }
    res.status(401).json({ error: "Invalid or altered access token" });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
      await User.findOneAndUpdate(
        { refresh_token: refreshToken },
        { $set: { refresh_token: null } }
      );
    }
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    res.status(200).json({ message: "Successfully logged out" });
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getFriendsPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    const myPosts = await Post.find({ user_id: String(req.params.id) });
    const friendsPosts = [...myPosts];
    if (user) {
      for (const friend of user.following) {
        const posts = await Post.find({ user_id: String(friend.user_id) });
        friendsPosts.push(...posts);

      }
      const sortedPosts = friendsPosts.sort((a, b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

      const arrayPost = [];
      for (const post of sortedPosts) {
        const userPost = post.toObject() as typeof post & { bio?: any };
        const postUser = await User.findById(post.user_id)
        if (postUser) {
          const userData = postUser.toJSON()
          userPost.bio = userData.bio
          arrayPost.push(userPost);
        }
      }
      res.status(200).json(arrayPost);
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateBio = async (req: Request, res: Response): Promise<void> => {
  try {
    if (await User.findById(req.params.id)) {
      const user = await User.findByIdAndUpdate(req.params.id, { bio: req.body }, {
        returnDocument: 'after'
      });
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: `User ${req.params.id} does not exist!` });
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateFollowing = async (req: Request, res: Response): Promise<void> => {
  try {
    if (await User.findById(req.params.id)) {
      const user = await User.findByIdAndUpdate(req.params.id,
        { $push: { following: req.body } },
        { new: true }
      );
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: `User ${req.params.id} does not exist!` });
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateFollowed = async (req: Request, res: Response): Promise<void> => {
  try {
    if (await User.findById(req.params.id)) {
      const user = await User.findByIdAndUpdate(req.params.id,
        { $push: { followed: req.body } },
        { new: true }
      );
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: `User ${req.params.id} does not exist!` });
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await User.findByIdAndDelete(id);
    if (deleted) {
      res.status(200).send("User deleted");
    } else {
      res.status(404).send("User not found");
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};


export const getUserSuggestions = async (req: Request, res: Response): Promise<void> => {
  try {
    const currentUserId = req.params.id;
    const users = await User.aggregate([
      {
        $match: {
          _id: { $ne: new Types.ObjectId(String(currentUserId)) }
        }
      },
      { $sample: { size: 9 } },
      { $project: { password_digest: 0 } }
    ])
    res.status(200).json(users);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getUserFriends = async (req: Request, res: Response): Promise<void> => {
  try {
    const friends = await User.findById(req.params.id).select('following')
    const users = await User.find({ _id: { $in: friends?.following.map(friend => friend.user_id) } }).select('first_name last_name email bio')
    res.status(200).json(users);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getUserFriend = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      const boolean = user.following.some(user => user.user_id === req.params.userId)
      res.status(200).json(boolean);
    } else {
      res.status(200).json(false)
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getSearchUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find({ first_name: String(req.params.first), last_name: String(req.params.last) });
    if (users) {
      for (const user of users) {
        const boolean = user.followed.some((followed) => followed.user_id === req.params.id);
        user.following_status = boolean;
      }
      res.status(200).json(users);
    } else {
      res.status(200).json(false)
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

const escapeRegExp = (string: string): string => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

export const getSearchBar = async (req: Request, res: Response): Promise<void> => {
  try {
    const firstParam = typeof req.params.first === 'string' ? req.params.first : '';
    const lastParam = typeof req.params.last === 'string' ? req.params.last : '';

    const query: any = {};

    if (firstParam.trim() !== '') {
      query.first_name = { $regex: new RegExp(`^${escapeRegExp(firstParam.trim())}`, 'i') };
    }

    if (lastParam.trim() !== '') {
      query.last_name = { $regex: new RegExp(`^${escapeRegExp(lastParam.trim())}`, 'i') };
    }

    if (Object.keys(query).length === 0) {
      res.status(200).json([]);
      return;
    }

    const users = await User.find(query);
    res.status(200).json(users);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};



export const createLink = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;
  try {
    if (email) {
      const token = random(30);
      const user = await User.findOneAndUpdate(
        { email: email },
        { $set: { reset_token: token } },
        { returnDocument: 'after', upsert: false }
      );
      if (!user) {
        res.status(404).send('No user found with that email address');
        return;
      }
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      } as nodemailer.TransportOptions);
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Password Reset',
        text: `Click the following link to reset your password: ${process.env.FRONTEND_URL || 'http://localhost:3001/'}reset-password/${user._id}/${token}`
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          res.status(500).send('Error sending email');
        } else {
          res.status(200).send('Check your email for instructions on resetting your password');
        }
      })

    }
    else {
      res.status(404).send('Email not found');
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
}

export const authResetLink = async (req: Request, res: Response): Promise<void> => {
  const { token, userId } = req.params;
  try {
    const user = await User.findOne({ _id: userId }).select("reset_token")
    if (!user) {
      res.status(401).send("Invalid Credentials");
      return;
    }
    if (user.reset_token) {
      if (user.reset_token === token) {
        res.status(200).send(true);
      } else {
        res.status(200).send(false);
      }
    } else {
      res.status(404).send('Invalid or expired token');
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }

};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  const { password } = req.body;
  try {
    const password_digest = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS))

    const user = await User.findByIdAndUpdate(req.params.userId, { password_digest: password_digest }, {
      returnDocument: 'after',
    });
    if (user) {
      res.status(200).send('Password successfully reseted');
      await User.findByIdAndUpdate(req.params.userId, { reset_token: '' }, {
        new: true,
      });
    }

  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }

};

export const createErrorLog = async (req: Request, res: Response): Promise<void> => {
  try {
    const errorLog = new ErrorLogs(req.body);
    await errorLog.save();
    res.status(201).json(errorLog);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

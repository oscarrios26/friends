import jwt, { type JwtPayload } from "jsonwebtoken";
import Post from "../../models/post.js";
import type { Request, Response, NextFunction } from 'express';

export const verifyPost = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as JwtPayload;
      const userId = req.body.user_id;

      if (user._id === userId) {
        next();
      }
    } else {
      res.status(403).json({ error: "Unauthorized" });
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

export const verifyPut = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as JwtPayload;
      const post = await Post.findById(req.params.id);
      if (!post) {
        res.status(404).json({ error: "Resource not found" });
        return;
      }

      if (post.user_id === user._id) {
        next();
      }
    } else {
      res.status(403).json({ error: "Unauthorized" });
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

export const verifyUser = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as JwtPayload;

      if (user._id === req.params.id) {
        next();
      } else {
        res.status(403).json({ error: "Unauthorized" });
      }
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



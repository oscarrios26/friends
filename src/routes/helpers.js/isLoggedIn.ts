import jwt, { type JwtPayload } from "jsonwebtoken";
import Post from "../../models/post.js";
import type { Request, Response, NextFunction } from 'express';

const verifyPost = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }
    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.TOKEN_KEY!) as JwtPayload;
      const userId = req.body.user_id;
      if (user._id === userId) {
        next();
      }
      else {
        res.status(403).send("Unauthorized");
      }
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

const verifyPut = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }
    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.TOKEN_KEY!) as JwtPayload;
      const post = await Post.find({ _id: `${req.params.id}` });
      if (!post) {
        res.status(403).send("Unauthorized: Resource or user context not found");
        return;
      }
      if (post[0] && post[0].user_id === user._id) {
        next();
      } else {
        res.status(403).send("Unauthorized");
      }
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

const verifyUser = async function (req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      res.status(401).json({ error: "No authorization token provided" });
      return;
    }
    const token = authHeader.split(" ")[1];
    if (token) {
      const user = jwt.verify(token, process.env.TOKEN_KEY!) as JwtPayload;
      if (user._id === req.params.id) {
        next();
      }
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export { verifyPost, verifyPut, verifyUser };

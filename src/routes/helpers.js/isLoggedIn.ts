import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from 'express';

export const verifyUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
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

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET) as jwt.JwtPayload;

    next();

  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === 'TokenExpiredError') {
      res.status(401).json({ error: "Access token expired", code: "TOKEN_EXPIRED" });
      return;
    }
    res.status(401).json({ error: "Invalid or altered access token" });
  }
};

import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
export function requireAuth(req:Request, res:Response, next:NextFunction) {
  try {
    const payload = jwt.verify(req.cookies.token, process.env.JWT_SECRET!) as { userId: number };;
    req.userId = payload.userId ;
    next();
  } catch {
    res.status(401).json({ error: "not logged in" });
  }
}
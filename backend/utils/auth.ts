import { Request, Response, NextFunction } from 'express';
import { users } from '../store';
import { User } from '../types/user';

export interface AuthenticatedRequest extends Request {
  user?: User | null;
}

export function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void | Response {
  const userId = req.headers['x-user-id'] as string;

  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized: missing x-user-id header' });
  }

  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized: invalid user' });
  }

  req.user = user;
  next();
}

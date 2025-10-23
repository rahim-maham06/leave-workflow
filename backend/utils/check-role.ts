import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth';

export function checkRole(allowedRoles?: ('Employee' | 'Manager')[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!allowedRoles || allowedRoles.length === 0) {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: Invalid role' });
    }

    return next();
  };
}

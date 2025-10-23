import { Router, Response } from 'express';
import { applyLeave, getPending, approveLeave, getSummary } from '../services/leaveService';
import { authenticate, AuthenticatedRequest } from '../utils/auth';
import { checkRole } from '../utils/check-role';

const router = Router();

router.post('/apply', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const result = applyLeave(req.user!, req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.get('/pending', authenticate, checkRole(['Manager']), (req: AuthenticatedRequest, res: Response) => {
  try {
    const result = getPending(req.user!);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.post('/approve/:id', authenticate, checkRole(['Manager']), (req: AuthenticatedRequest, res: Response) => {
  try {
    const { action } = req.body;
    const result = approveLeave(req.user!, req.params.id, action);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

router.get('/summary', authenticate, checkRole(['Manager']), (req: AuthenticatedRequest, res: Response) => {
  try {
    const month = req.query.month as string | undefined;
    const result = getSummary(req.user!, month);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});


export default router;

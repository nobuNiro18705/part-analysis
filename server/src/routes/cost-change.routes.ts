import { Router } from 'express';
import { CostChangeController } from '../controllers/cost-change.controller';

export function createCostChangeRouter(): Router {
  const router = Router();
  const controller = new CostChangeController();

  router.post('/search', controller.search);
  router.post('/summary', controller.summary);

  return router;
}

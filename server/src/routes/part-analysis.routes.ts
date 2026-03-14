import { Router } from 'express';
import { PartAnalysisController } from '../controllers/part-analysis.controller';

export function createPartAnalysisRouter(): Router {
  const router = Router();
  const controller = new PartAnalysisController();

  router.post('/all', controller.getAll);

  return router;
}

import { Router } from 'express';
import { WorkRecordController } from '../controllers/work-record.controller';

export function createWorkRecordRouter(): Router {
  const router = Router();
  const controller = new WorkRecordController();

  router.get('/list', controller.list);
  router.post('/', controller.create);

  return router;
}

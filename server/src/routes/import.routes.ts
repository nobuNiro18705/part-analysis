import { Router } from 'express';
import { ImportController } from '../controllers/import.controller';

export function createImportRouter(): Router {
  const router = Router();
  const controller = new ImportController();

  router.post('/upload', controller.upload);
  router.get('/history', controller.history);

  return router;
}

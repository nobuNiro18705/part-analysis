import express from 'express';
import { createCostChangeRouter } from './routes/cost-change.routes';
import { createImportRouter } from './routes/import.routes';
import { createPartAnalysisRouter } from './routes/part-analysis.routes';
import { createWorkRecordRouter } from './routes/work-record.routes';
import { errorHandler } from './middlewares/error-handler';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.use('/api/cost-change', createCostChangeRouter());
  app.use('/api/part-analysis', createPartAnalysisRouter());
  app.use('/api/work-record', createWorkRecordRouter());
  app.use('/api/import', createImportRouter());

  app.use(errorHandler);

  return app;
}

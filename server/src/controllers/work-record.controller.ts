import type { Request, Response } from 'express';
import { AppError } from '../errors/app-error';
import type { WorkRecordCreateRequestDto } from '../models/dto/work-record.dto';
import { CreateWorkRecordService } from '../services/work-record/create-work-record.service';
import { ListWorkRecordsService } from '../services/work-record/list-work-records.service';

export class WorkRecordController {
  constructor(
    private readonly listService = new ListWorkRecordsService(),
    private readonly createService = new CreateWorkRecordService(),
  ) {}

  list = (req: Request, res: Response): void => {
    const partNo = String(req.query.partNo ?? '');
    if (!partNo) {
      throw new AppError('VALIDATION_ERROR', 'partNo query is required', {
        fields: [{ field: 'partNo', message: '必須です' }],
      });
    }

    const result = this.listService.execute(partNo);
    res.json(result);
  };

  create = (req: Request, res: Response): void => {
    const body = req.body as WorkRecordCreateRequestDto;
    const result = this.createService.execute(body);
    res.json(result);
  };
}

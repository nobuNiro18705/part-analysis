import type { Request, Response } from 'express';
import type { PartAnalysisRequestDto } from '../models/dto/part-analysis.dto';
import { GetPartAnalysisAllService } from '../services/part-analysis/get-part-analysis-all.service';

export class PartAnalysisController {
  constructor(private readonly allService = new GetPartAnalysisAllService()) {}

  getAll = (req: Request, res: Response): void => {
    const body = req.body as PartAnalysisRequestDto;
    const result = this.allService.execute(body);
    res.json(result);
  };
}

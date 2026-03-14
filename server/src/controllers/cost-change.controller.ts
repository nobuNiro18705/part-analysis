import type { Request, Response } from 'express';
import type {
  CostChangeSearchRequestDto,
  CostChangeSummaryRequestDto,
} from '../models/dto/cost-change.dto';
import { SearchCostChangeListService } from '../services/cost-change/search-cost-change-list.service';
import { GetCostChangeSummaryService } from '../services/cost-change/get-cost-change-summary.service';

export class CostChangeController {
  constructor(
    private readonly searchService = new SearchCostChangeListService(),
    private readonly summaryService = new GetCostChangeSummaryService(),
  ) {}

  search = (req: Request, res: Response): void => {
    const body = req.body as CostChangeSearchRequestDto;
    const result = this.searchService.execute(body);
    res.json(result);
  };

  summary = (req: Request, res: Response): void => {
    const body = req.body as CostChangeSummaryRequestDto;
    const result = this.summaryService.execute(body);
    res.json(result);
  };
}

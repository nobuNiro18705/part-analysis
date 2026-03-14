import type {
  CostChangeSummaryRequestDto,
  CostChangeSummaryResponseDto,
} from '../../models/dto/cost-change.dto';
import { CostChangeRepository } from '../../repositories/cost-change.repository';
import { CostChangeMapper } from '../../mappers/cost-change.mapper';

export class GetCostChangeSummaryService {
  constructor(
    private readonly repository = new CostChangeRepository(),
    private readonly mapper = new CostChangeMapper(),
  ) {}

  execute(request: CostChangeSummaryRequestDto): CostChangeSummaryResponseDto {
    const filters = request.filters ?? [];
    const importId = this.resolveImportId(request.targetMonth, request.importId);

    for (const filter of filters) {
      if (!['eq', 'contains', 'gte', 'lte'].includes(filter.operator)) {
        throw new Error(`filter operator is not allowed: ${filter.operator}`);
      }
    }

    const result = this.repository.getSummary({
      importId,
      filters,
    });

    const filterSummaryText = this.toFilterSummaryText(filters);

    return this.mapper.toSummaryResponse({
      targetMonth: request.targetMonth,
      importId,
      totalCount: result.totalCount,
      filteredCount: result.filteredCount,
      filterSummaryText,
      rangeCounts: result.rangeCounts,
    });
  }

  private resolveImportId(targetMonth: string, importId?: string): string {
    if (importId) return importId;

    const resolved = this.repository.resolveActiveImportId(targetMonth, 'costChange');
    if (!resolved) {
      throw new Error(`active import not found: targetMonth=${targetMonth}`);
    }

    return resolved;
  }

  private toFilterSummaryText(filters: CostChangeSummaryRequestDto['filters']): string {
    if (!filters || filters.length === 0) return 'フィルタなし';

    return filters.map((x) => `${x.column} ${x.operator} ${x.value}`).join(', ');
  }
}

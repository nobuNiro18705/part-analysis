import type {
  CostChangeSearchRequestDto,
  CostChangeSearchResponseDto,
} from '../../models/dto/cost-change.dto';
import { CostChangeRepository } from '../../repositories/cost-change.repository';
import { CostChangeMapper } from '../../mappers/cost-change.mapper';

const ALLOWED_SORT_COLUMNS = new Set([
  'differenceAmount',
  'inspectionDate',
  'supplierCode',
  'partNo',
  'orderNo',
]);

export class SearchCostChangeListService {
  constructor(
    private readonly repository = new CostChangeRepository(),
    private readonly mapper = new CostChangeMapper(),
  ) {}

  execute(request: CostChangeSearchRequestDto): CostChangeSearchResponseDto {
    const sortColumn = this.resolveSortColumn(request.sortColumn);
    const sortOrder = this.resolveSortOrder(request.sortOrder);
    const filters = this.resolveFilters(request.filters ?? []);
    const importId = this.resolveImportId(request.targetMonth, request.importId);

    const result = this.repository.search({
      importId,
      offset: request.offset,
      limit: request.limit,
      sortColumn,
      sortOrder,
      filters,
    });

    return this.mapper.toSearchResponse({
      targetMonth: request.targetMonth,
      importId,
      offset: request.offset,
      limit: request.limit,
      totalCount: result.totalCount,
      filteredCount: result.filteredCount,
      rows: result.rows,
    });
  }

  private resolveSortColumn(sortColumn?: string): string {
    if (!sortColumn) return 'differenceAmount';

    if (!ALLOWED_SORT_COLUMNS.has(sortColumn)) {
      throw new Error(`sortColumn is not allowed: ${sortColumn}`);
    }

    return sortColumn;
  }

  private resolveSortOrder(sortOrder?: string): 'asc' | 'desc' {
    if (sortOrder === 'asc' || sortOrder === 'desc') {
      return sortOrder;
    }
    return 'desc';
  }

  private resolveFilters(filters: CostChangeSearchRequestDto['filters']) {
    const normalized = filters ?? [];

    for (const filter of normalized) {
      if (!['eq', 'contains', 'gte', 'lte'].includes(filter.operator)) {
        throw new Error(`filter operator is not allowed: ${filter.operator}`);
      }
    }

    return normalized;
  }

  private resolveImportId(targetMonth: string, importId?: string): string {
    if (importId) return importId;

    const resolved = this.repository.resolveActiveImportId(targetMonth, 'costChange');
    if (!resolved) {
      throw new Error(`active import not found: targetMonth=${targetMonth}`);
    }

    return resolved;
  }
}

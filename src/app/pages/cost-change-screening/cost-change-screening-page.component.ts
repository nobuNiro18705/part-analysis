import { CostChangeApiService } from '../../services/cost-change-api.service';
import type {
  CostChangeSearchResponse,
  CostChangeSummaryResponse,
  GridFilter,
} from '../../models/api-types';

export class CostChangeScreeningPageComponent {
  targetMonth = '2026-04';
  currentImportId?: string;

  filters: GridFilter[] = [];
  sortColumn = 'differenceAmount';
  sortOrder: 'asc' | 'desc' = 'desc';

  offset = 0;
  limit = 200;

  totalCount = 0;
  filteredCount = 0;

  rows: Array<Record<string, unknown>> = [];
  summary?: CostChangeSummaryResponse;

  selectedRow?: Record<string, unknown>;

  private readonly api = new CostChangeApiService();
  private readonly onWorkRecordUpdated = (event: MessageEvent): void => {
    const data = event.data as { type?: string };
    if (data?.type !== 'WORK_RECORD_UPDATED') return;

    void this.refreshLatestRecordView();
  };

  async initialize(): Promise<void> {
    window.addEventListener('message', this.onWorkRecordUpdated);
    await this.search();
    await this.loadSummary();
  }

  destroy(): void {
    window.removeEventListener('message', this.onWorkRecordUpdated);
  }

  async search(): Promise<void> {
    const result: CostChangeSearchResponse = await this.api.searchList({
      targetMonth: this.targetMonth,
      importId: this.currentImportId,
      offset: this.offset,
      limit: this.limit,
      sortColumn: this.sortColumn,
      sortOrder: this.sortOrder,
      filters: this.filters,
    });

    this.currentImportId = result.importId;
    this.totalCount = result.totalCount;
    this.filteredCount = result.filteredCount;
    this.rows = result.rows;
  }

  async loadSummary(): Promise<void> {
    this.summary = await this.api.getSummary({
      targetMonth: this.targetMonth,
      importId: this.currentImportId,
      filters: this.filters,
    });
  }

  async onFilterChanged(filters: GridFilter[]): Promise<void> {
    this.filters = filters;
    this.offset = 0;

    await this.search();
    await this.loadSummary();
  }

  async onSortChanged(sortColumn: string, sortOrder: 'asc' | 'desc'): Promise<void> {
    this.sortColumn = sortColumn;
    this.sortOrder = sortOrder;

    await this.search();
    await this.loadSummary();
  }

  async onPageChanged(offset: number): Promise<void> {
    this.offset = offset;
    await this.search();
  }

  async refreshLatestRecordView(): Promise<void> {
    await this.search();
    await this.loadSummary();
  }

  onRowSelected(row: Record<string, unknown>): void {
    this.selectedRow = row;
  }

  openPartAnalysis(): void {
    const partNo = String(this.selectedRow?.partNo ?? '');
    if (!partNo) return;

    const url = `/part-analysis?targetMonth=${encodeURIComponent(this.targetMonth)}&partNo=${encodeURIComponent(partNo)}`;
    window.open(url, '_blank');
  }
}

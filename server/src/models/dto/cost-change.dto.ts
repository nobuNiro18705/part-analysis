import type { FilterOperator } from '../types/filter-operator';

export type GridFilter = {
  column: string;
  operator: FilterOperator;
  value: string | number;
};

export type CostChangeSearchRequestDto = {
  targetMonth: string;
  importId?: string;
  offset: number;
  limit: number;
  sortColumn?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: GridFilter[];
};

export type CostChangeRowDto = {
  id: number;
  partNo: string;
  partNoPrefix6: string;
  orderNo?: string;
  inspectionDate?: string;
  differenceAmount?: number;
  supplierCode?: string;
  latestJudgement?: 'MASTER_FIX' | 'NO_FIX';
  latestSummary?: string;
  rawColumns?: Record<string, string | number | null>;
};

export type CostChangeSearchResponseDto = {
  targetMonth: string;
  importId: string;
  offset: number;
  limit: number;
  totalCount: number;
  filteredCount: number;
  rows: CostChangeRowDto[];
};

export type CostChangeSummaryRequestDto = {
  targetMonth: string;
  importId?: string;
  filters?: GridFilter[];
};

export type CostChangeSummaryResponseDto = {
  targetMonth: string;
  importId: string;
  totalCount: number;
  filteredCount: number;
  filterSummaryText: string;
  rangeCounts: {
    gte100000: number;
    gte10000Lt100000: number;
    gte1000Lt10000: number;
  };
};

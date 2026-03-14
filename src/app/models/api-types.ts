export type ImportDataType =
  | 'costChange'
  | 'priceHistory'
  | 'priceChangeReason'
  | 'specialPrice';

export type JudgementType = 'MASTER_FIX' | 'NO_FIX';

export type FilterOperator = 'eq' | 'contains' | 'gte' | 'lte';

export type GridFilter = {
  column: string;
  operator: FilterOperator;
  value: string | number;
};

export type ApiErrorDetails = {
  fields?: Array<{ field: string; message: string }>;
  fatalErrors?: Array<{ row: number; column: string; message: string }>;
  warnings?: Array<{ row: number; column: string; message: string }>;
};

export type ApiErrorResponse = {
  code: string;
  message: string;
  details?: ApiErrorDetails;
};

export type CostChangeSearchRequest = {
  targetMonth: string;
  importId?: string;
  offset: number;
  limit: number;
  sortColumn?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: GridFilter[];
};

export type CostChangeSearchResponse = {
  targetMonth: string;
  importId: string;
  offset: number;
  limit: number;
  totalCount: number;
  filteredCount: number;
  rows: Array<Record<string, unknown>>;
};

export type CostChangeSummaryResponse = {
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

export type PartAnalysisResponse = {
  targetMonth: string;
  partNo: string;
  partNoPrefix6: string;
  costChange: { count: number; rows: Array<Record<string, unknown>> };
  priceHistory: { count: number; rows: Array<Record<string, unknown>> };
  priceChangeReason: { count: number; rows: Array<Record<string, unknown>> };
  specialPrice: { count: number; rows: Array<Record<string, unknown>> };
};

export type WorkRecordItem = {
  recordId: number;
  workDate: string;
  judgement: JudgementType;
  summary: string;
  detail: string;
  masterFixDetail: Record<string, unknown> | null;
  errorDetail: Record<string, unknown> | null;
  createdAt: string;
};

export type WorkRecordListResponse = {
  partNo: string;
  records: WorkRecordItem[];
};

export type ImportHistoryResponse = {
  dataType: ImportDataType;
  targetMonth: string;
  items: Array<{
    importId: string;
    fileName: string;
    importTime: string;
    status: 'active' | 'inactive';
    warningCount: number;
  }>;
};

export type ImportUploadRequest = {
  dataType: ImportDataType;
  targetMonth: string;
  fileName?: string;
};

export type ImportUploadResponse = {
  importId: string;
  dataType: ImportDataType;
  targetMonth: string;
  warningCount: number;
  warnings?: Array<{ row: number; column: string; message: string }>;
  message: string;
};

export type PartAnalysisRequestDto = {
  targetMonth: string;
  partNo: string;
};

export type PartAnalysisDataset<T> = {
  count: number;
  rows: T[];
};

export type PartAnalysisResponseDto = {
  targetMonth: string;
  partNo: string;
  partNoPrefix6: string;
  costChange: PartAnalysisDataset<Record<string, unknown>>;
  priceHistory: PartAnalysisDataset<Record<string, unknown>>;
  priceChangeReason: PartAnalysisDataset<Record<string, unknown>>;
  specialPrice: PartAnalysisDataset<Record<string, unknown>>;
};

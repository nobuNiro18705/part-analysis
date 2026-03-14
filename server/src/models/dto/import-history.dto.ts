import type { ImportDataType } from '../types/import-data-type';

export type ImportUploadRequestDto = {
  dataType: ImportDataType;
  targetMonth: string;
  fileName?: string;
};

export type ImportUploadResponseDto = {
  importId: string;
  dataType: ImportDataType;
  targetMonth: string;
  warningCount: number;
  warnings?: Array<{ row: number; column: string; message: string }>;
  message: string;
};

export type ImportHistoryItemDto = {
  importId: string;
  fileName: string;
  importTime: string;
  status: 'active' | 'inactive';
  warningCount: number;
};

export type ImportHistoryResponseDto = {
  dataType: ImportDataType;
  targetMonth: string;
  items: ImportHistoryItemDto[];
};

import type { JudgementType } from '../types/judgement-type';

export type MasterFixDetailDto = {
  reason: string;
  supplierCode: string;
  currentApplyDate: string;
  newApplyDate: string;
  currentUnitPrice: number;
  newUnitPrice: number;
  currentChangeAmount?: number;
  newChangeAmount?: number;
};

export type ErrorDetailDto = {
  errorReason: string;
  remarks: string;
};

export type WorkRecordCreateRequestDto = {
  partNo: string;
  workDate: string;
  judgement: JudgementType;
  summary: string;
  detail: string;
  masterFixDetail?: MasterFixDetailDto;
  errorDetail?: ErrorDetailDto;
};

export type WorkRecordItemDto = {
  recordId: number;
  workDate: string;
  judgement: JudgementType;
  summary: string;
  detail: string;
  masterFixDetail: MasterFixDetailDto | null;
  errorDetail: ErrorDetailDto | null;
  createdAt: string;
};

export type WorkRecordListResponseDto = {
  partNo: string;
  records: WorkRecordItemDto[];
};

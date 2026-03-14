import type { JudgementType } from '../models/types/judgement-type';

export type ImportHistoryMock = {
  importId: string;
  dataType: 'costChange' | 'priceHistory' | 'priceChangeReason' | 'specialPrice';
  targetMonth: string;
  fileName: string;
  importTime: string;
  warningCount: number;
  active: boolean;
};

export type CostChangeMockRow = {
  id: number;
  importId: string;
  partNo: string;
  partNoPrefix6: string;
  orderNo: string;
  inspectionDate: string;
  differenceAmount: number;
  supplierCode: string;
};

export type WorkRecordMock = {
  recordId: number;
  partNo: string;
  workDate: string;
  judgement: JudgementType;
  summary: string;
  detail: string;
  masterFixDetail: Record<string, unknown> | null;
  errorDetail: Record<string, unknown> | null;
  createdAt: string;
};

export type PriceHistoryMockRow = {
  id: number;
  importId: string;
  partNo: string;
  partNoPrefix6: string;
  applyDate: string;
  price: number;
  supplierCode: string;
};

export type PriceChangeReasonMockRow = {
  id: number;
  importId: string;
  partNo: string;
  partNoPrefix6: string;
  reasonCode: string;
  reasonName: string;
  changeAmount: number;
};

export type SpecialPriceMockRow = {
  id: number;
  importId: string;
  partNo: string;
  partNoPrefix6: string;
  applyDate: string;
  price: number;
  supplierCode: string;
};

export const importHistoryMock: ImportHistoryMock[] = [
  {
    importId: '123',
    dataType: 'costChange',
    targetMonth: '2026-04',
    fileName: 'cost_change_202604.xlsx',
    importTime: '2026-04-10T09:00:00',
    warningCount: 2,
    active: true,
  },
  {
    importId: '120',
    dataType: 'costChange',
    targetMonth: '2026-04',
    fileName: 'cost_change_202604_v1.xlsx',
    importTime: '2026-04-08T15:00:00',
    warningCount: 0,
    active: false,
  },
  {
    importId: '223',
    dataType: 'priceHistory',
    targetMonth: '2026-04',
    fileName: 'price_history_202604.xlsx',
    importTime: '2026-04-10T09:05:00',
    warningCount: 0,
    active: true,
  },
  {
    importId: '323',
    dataType: 'priceChangeReason',
    targetMonth: '2026-04',
    fileName: 'price_change_reason_202604.xlsx',
    importTime: '2026-04-10T09:10:00',
    warningCount: 1,
    active: true,
  },
  {
    importId: '423',
    dataType: 'specialPrice',
    targetMonth: '2026-04',
    fileName: 'special_price_202604.xlsx',
    importTime: '2026-04-10T09:20:00',
    warningCount: 0,
    active: true,
  },
];

export const costChangeRowsMock: CostChangeMockRow[] = [
  {
    id: 1,
    importId: '123',
    partNo: 'A1234567',
    partNoPrefix6: 'A12345',
    orderNo: 'ORD001',
    inspectionDate: '2026-04-01',
    differenceAmount: 120000,
    supplierCode: 'SUP01',
  },
  {
    id: 2,
    importId: '123',
    partNo: 'A1234001',
    partNoPrefix6: 'A12340',
    orderNo: 'ORD002',
    inspectionDate: '2026-04-02',
    differenceAmount: 45000,
    supplierCode: 'SUP01',
  },
  {
    id: 3,
    importId: '123',
    partNo: 'B9876543',
    partNoPrefix6: 'B98765',
    orderNo: 'ORD003',
    inspectionDate: '2026-04-03',
    differenceAmount: 2500,
    supplierCode: 'SUP99',
  },
  {
    id: 4,
    importId: '123',
    partNo: 'C7777001',
    partNoPrefix6: 'C77770',
    orderNo: 'ORD004',
    inspectionDate: '2026-04-10',
    differenceAmount: 980,
    supplierCode: 'SUP03',
  },
];

export const workRecordsMock: WorkRecordMock[] = [
  {
    recordId: 101,
    partNo: 'A1234567',
    workDate: '2026-04-10',
    judgement: 'MASTER_FIX',
    summary: '適用日修正',
    detail: '旧マスタ適用日が誤っているため修正',
    masterFixDetail: {
      reason: '適用日誤り',
      supplierCode: 'SUP01',
      currentApplyDate: '2026-03-01',
      newApplyDate: '2026-04-01',
      currentUnitPrice: 120,
      newUnitPrice: 130,
      currentChangeAmount: 10000,
      newChangeAmount: 12000,
    },
    errorDetail: null,
    createdAt: '2026-04-10T10:22:00',
  },
  {
    recordId: 99,
    partNo: 'B9876543',
    workDate: '2026-03-15',
    judgement: 'NO_FIX',
    summary: '修正不要確認済',
    detail: '現行データで妥当と判断',
    masterFixDetail: null,
    errorDetail: {
      errorReason: '集計対象外の変動',
      remarks: '修正不要',
    },
    createdAt: '2026-03-15T09:40:00',
  },
];

export const priceHistoryRowsMock: PriceHistoryMockRow[] = [
  {
    id: 10,
    importId: '223',
    partNo: 'A1234001',
    partNoPrefix6: 'A12340',
    applyDate: '2026-03-01',
    price: 150,
    supplierCode: 'SUP01',
  },
  {
    id: 11,
    importId: '223',
    partNo: 'A1234568',
    partNoPrefix6: 'A12345',
    applyDate: '2026-04-01',
    price: 170,
    supplierCode: 'SUP01',
  },
];

export const priceChangeReasonRowsMock: PriceChangeReasonMockRow[] = [
  {
    id: 20,
    importId: '323',
    partNo: 'A1234999',
    partNoPrefix6: 'A12349',
    reasonCode: 'R01',
    reasonName: '購買価格改定',
    changeAmount: 10,
  },
  {
    id: 21,
    importId: '323',
    partNo: 'A1234567',
    partNoPrefix6: 'A12345',
    reasonCode: 'R02',
    reasonName: '市場変動',
    changeAmount: 5,
  },
];

export const specialPriceRowsMock: SpecialPriceMockRow[] = [
  {
    id: 30,
    importId: '423',
    partNo: 'A1234555',
    partNoPrefix6: 'A12345',
    applyDate: '2026-02-01',
    price: 120,
    supplierCode: 'SUP01',
  },
  {
    id: 31,
    importId: '423',
    partNo: 'B9876555',
    partNoPrefix6: 'B98765',
    applyDate: '2026-03-01',
    price: 110,
    supplierCode: 'SUP99',
  },
];

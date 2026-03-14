import type { ImportDataType, JudgementType } from '../models/api-types';

export const importDataTypeLabelMap: Record<ImportDataType, string> = {
  costChange: '原価変動データ',
  priceHistory: '単価履歴データ',
  priceChangeReason: '理由別価格変動表',
  specialPrice: '特値マスタ',
};

export const judgementLabelMap: Record<JudgementType, string> = {
  MASTER_FIX: 'マスタ修正',
  NO_FIX: '修正不要',
};

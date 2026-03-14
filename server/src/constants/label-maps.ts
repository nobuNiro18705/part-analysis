import type { ImportDataType } from '../models/types/import-data-type';
import type { JudgementType } from '../models/types/judgement-type';

export const IMPORT_DATA_TYPE_LABEL_MAP: Record<ImportDataType, string> = {
  costChange: '原価変動データ',
  priceHistory: '単価履歴データ',
  priceChangeReason: '理由別価格変動表',
  specialPrice: '特値マスタ',
};

export const JUDGEMENT_LABEL_MAP: Record<JudgementType, string> = {
  MASTER_FIX: 'マスタ修正',
  NO_FIX: '修正不要',
};

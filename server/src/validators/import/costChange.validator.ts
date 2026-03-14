import type { ApiFatalError, ApiWarning } from '../../models/dto/api-error.dto';

export function validateCostChangeFile(input: {
  fileName?: string;
}): { fatalErrors: ApiFatalError[]; warnings: ApiWarning[] } {
  const fatalErrors: ApiFatalError[] = [];
  const warnings: ApiWarning[] = [];

  if (!input.fileName) {
    fatalErrors.push({ row: 0, column: 'file', message: 'ファイル未選択です' });
    return { fatalErrors, warnings };
  }

  if (!/\.(xlsx|csv)$/i.test(input.fileName)) {
    fatalErrors.push({ row: 0, column: 'file', message: '拡張子は xlsx/csv のみ対応です' });
  }

  if (/warn/i.test(input.fileName)) {
    warnings.push({ row: 10, column: 'supplierCode', message: '空欄' });
  }

  return { fatalErrors, warnings };
}

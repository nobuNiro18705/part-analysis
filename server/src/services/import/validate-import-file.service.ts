import type { ApiFatalError, ApiWarning } from '../../models/dto/api-error.dto';
import type { ImportDataType } from '../../models/types/import-data-type';
import { validateCostChangeFile } from '../../validators/import/costChange.validator';
import { validatePriceHistoryFile } from '../../validators/import/priceHistory.validator';
import { validatePriceChangeReasonFile } from '../../validators/import/priceChangeReason.validator';
import { validateSpecialPriceFile } from '../../validators/import/specialPrice.validator';

export class ValidateImportFileService {
  execute(params: {
    dataType: ImportDataType;
    fileName?: string;
  }): { fatalErrors: ApiFatalError[]; warnings: ApiWarning[] } {
    switch (params.dataType) {
      case 'costChange':
        return validateCostChangeFile(params);
      case 'priceHistory':
        return validatePriceHistoryFile(params);
      case 'priceChangeReason':
        return validatePriceChangeReasonFile(params);
      case 'specialPrice':
        return validateSpecialPriceFile(params);
      default:
        return {
          fatalErrors: [{ row: 0, column: 'dataType', message: '未対応のdataTypeです' }],
          warnings: [],
        };
    }
  }
}

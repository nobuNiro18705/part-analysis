import type { Request, Response } from 'express';
import { AppError } from '../errors/app-error';
import type { ImportUploadRequestDto } from '../models/dto/import-history.dto';
import type { ImportDataType } from '../models/types/import-data-type';
import { UploadImportFileService } from '../services/import/upload-import-file.service';
import { GetImportHistoryService } from '../services/import/get-import-history.service';

export class ImportController {
  constructor(
    private readonly uploadService = new UploadImportFileService(),
    private readonly historyService = new GetImportHistoryService(),
  ) {}

  upload = (req: Request, res: Response): void => {
    // multipart未接続のため、現段階では body.fileName を受ける
    const body = req.body as ImportUploadRequestDto;
    const result = this.uploadService.execute(body);
    res.json(result);
  };

  history = (req: Request, res: Response): void => {
    const dataTypeRaw = String(req.query.dataType ?? '');
    const targetMonth = String(req.query.targetMonth ?? '');

    if (!dataTypeRaw || !targetMonth) {
      throw new AppError('VALIDATION_ERROR', 'dataType and targetMonth are required', {
        fields: [
          { field: 'dataType', message: '必須です' },
          { field: 'targetMonth', message: '必須です' },
        ],
      });
    }

    if (!['costChange', 'priceHistory', 'priceChangeReason', 'specialPrice'].includes(dataTypeRaw)) {
      throw new AppError('VALIDATION_ERROR', 'dataType is invalid', {
        fields: [{ field: 'dataType', message: '許可されていない値です' }],
      });
    }

    const dataType = dataTypeRaw as ImportDataType;
    const result = this.historyService.execute({ dataType, targetMonth });
    res.json(result);
  };
}

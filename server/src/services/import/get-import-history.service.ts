import type { ImportHistoryResponseDto } from '../../models/dto/import-history.dto';
import type { ImportDataType } from '../../models/types/import-data-type';
import { ImportHistoryRepository } from '../../repositories/import-history.repository';

export class GetImportHistoryService {
  constructor(private readonly repository = new ImportHistoryRepository()) {}

  execute(params: {
    dataType: ImportDataType;
    targetMonth: string;
  }): ImportHistoryResponseDto {
    return {
      dataType: params.dataType,
      targetMonth: params.targetMonth,
      items: this.repository.list(params.dataType, params.targetMonth),
    };
  }
}

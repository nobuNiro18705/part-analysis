import { AppError } from '../../errors/app-error';
import type {
  ImportUploadRequestDto,
  ImportUploadResponseDto,
} from '../../models/dto/import-history.dto';
import { ImportHistoryRepository } from '../../repositories/import-history.repository';
import { ValidateImportFileService } from './validate-import-file.service';

export class UploadImportFileService {
  constructor(
    private readonly validateService = new ValidateImportFileService(),
    private readonly repository = new ImportHistoryRepository(),
  ) {}

  execute(request: ImportUploadRequestDto): ImportUploadResponseDto {
    const validated = this.validateService.execute({
      dataType: request.dataType,
      fileName: request.fileName,
    });

    if (validated.fatalErrors.length > 0) {
      throw new AppError('IMPORT_VALIDATION_ERROR', '取込に失敗しました', {
        fatalErrors: validated.fatalErrors,
      });
    }

    const fileName = request.fileName ?? `${request.dataType}_${request.targetMonth}.xlsx`;

    // 擬似トランザクション: pending登録 -> 旧版無効化 -> 新版有効化
    const newImportId = this.repository.createPending({
      dataType: request.dataType,
      targetMonth: request.targetMonth,
      fileName,
      warningCount: validated.warnings.length,
    });

    this.repository.deactivateOld(request.dataType, request.targetMonth);
    this.repository.activate(newImportId);

    return {
      importId: newImportId,
      dataType: request.dataType,
      targetMonth: request.targetMonth,
      warningCount: validated.warnings.length,
      warnings: validated.warnings.length > 0 ? validated.warnings : undefined,
      message: '取込が完了しました',
    };
  }
}

import type { ImportDataType } from '../../models/api-types';
import type { ImportHistoryResponse, ImportUploadResponse } from '../../models/api-types';
import { ApiRequestError, ImportApiService } from '../../services/import-api.service';

export class ImportPanelComponent {
  targetMonth = '2026-04';
  selectedDataType: ImportDataType = 'costChange';
  selectedFileName = '';

  dataTypes: ImportDataType[] = [
    'costChange',
    'priceHistory',
    'priceChangeReason',
    'specialPrice',
  ];

  uploadResult?: ImportUploadResponse;
  history?: ImportHistoryResponse;
  errorMessage = '';
  fatalErrors: Array<{ row: number; column: string; message: string }> = [];
  warnings: Array<{ row: number; column: string; message: string }> = [];

  private readonly api = new ImportApiService();

  async upload(): Promise<void> {
    this.errorMessage = '';
    this.uploadResult = undefined;
    this.fatalErrors = [];
    this.warnings = [];

    try {
      this.uploadResult = await this.api.upload({
        dataType: this.selectedDataType,
        targetMonth: this.targetMonth,
        fileName: this.selectedFileName || undefined,
      });
      this.warnings = this.uploadResult.warnings ?? [];
      await this.loadHistory();
    } catch (err) {
      if (err instanceof ApiRequestError) {
        this.errorMessage = err.message;
        this.fatalErrors = err.payload?.details?.fatalErrors ?? [];
        this.warnings = err.payload?.details?.warnings ?? [];
      } else {
        this.errorMessage = err instanceof Error ? err.message : 'upload failed';
      }
    }
  }

  async loadHistory(): Promise<void> {
    this.errorMessage = '';

    try {
      this.history = await this.api.getImportHistory(this.selectedDataType, this.targetMonth);
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : 'history load failed';
    }
  }
}

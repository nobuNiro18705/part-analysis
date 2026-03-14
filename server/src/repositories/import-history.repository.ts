import { importHistoryMock } from '../config/mock-data';
import type { ImportDataType } from '../models/types/import-data-type';
import type { ImportHistoryItemDto } from '../models/dto/import-history.dto';

export class ImportHistoryRepository {
  list(dataType: ImportDataType, targetMonth: string): ImportHistoryItemDto[] {
    return importHistoryMock
      .filter((x) => x.dataType === dataType && x.targetMonth === targetMonth)
      .sort((a, b) => b.importTime.localeCompare(a.importTime))
      .map((x) => ({
        importId: x.importId,
        fileName: x.fileName,
        importTime: x.importTime,
        status: x.active ? 'active' : 'inactive',
        warningCount: x.warningCount,
      }));
  }

  createPending(params: {
    dataType: ImportDataType;
    targetMonth: string;
    fileName: string;
    warningCount: number;
  }): string {
    const nextId = String(
      Math.max(0, ...importHistoryMock.map((x) => Number(x.importId) || 0)) + 1,
    );

    importHistoryMock.push({
      importId: nextId,
      dataType: params.dataType,
      targetMonth: params.targetMonth,
      fileName: params.fileName,
      importTime: new Date().toISOString(),
      warningCount: params.warningCount,
      active: false,
    });

    return nextId;
  }

  deactivateOld(dataType: ImportDataType, targetMonth: string): void {
    for (const item of importHistoryMock) {
      if (item.dataType === dataType && item.targetMonth === targetMonth) {
        item.active = false;
      }
    }
  }

  activate(importId: string): void {
    const target = importHistoryMock.find((x) => x.importId === importId);
    if (!target) {
      throw new Error(`import not found: ${importId}`);
    }
    target.active = true;
  }
}

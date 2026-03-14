import {
  costChangeRowsMock,
  importHistoryMock,
  priceChangeReasonRowsMock,
  priceHistoryRowsMock,
  specialPriceRowsMock,
} from '../config/mock-data';
import type { ImportDataType } from '../models/types/import-data-type';

export class PartAnalysisRepository {
  resolveActiveImportId(targetMonth: string, dataType: ImportDataType): string | null {
    const active = importHistoryMock.find(
      (x) => x.targetMonth === targetMonth && x.dataType === dataType && x.active,
    );
    return active?.importId ?? null;
  }

  getCostChangeRows(importId: string, partNoPrefix6: string): Array<Record<string, unknown>> {
    return costChangeRowsMock
      .filter((x) => x.importId === importId && x.partNoPrefix6 === partNoPrefix6)
      .map((x) => ({
        id: x.id,
        partNo: x.partNo,
        orderNo: x.orderNo,
        inspectionDate: x.inspectionDate,
        differenceAmount: x.differenceAmount,
        supplierCode: x.supplierCode,
      }));
  }

  getPriceHistoryRows(importId: string, partNoPrefix6: string): Array<Record<string, unknown>> {
    return priceHistoryRowsMock
      .filter((x) => x.importId === importId && x.partNoPrefix6 === partNoPrefix6)
      .map((x) => ({
        id: x.id,
        partNo: x.partNo,
        applyDate: x.applyDate,
        price: x.price,
        supplierCode: x.supplierCode,
      }));
  }

  getPriceChangeReasonRows(
    importId: string,
    partNoPrefix6: string,
  ): Array<Record<string, unknown>> {
    return priceChangeReasonRowsMock
      .filter((x) => x.importId === importId && x.partNoPrefix6 === partNoPrefix6)
      .map((x) => ({
        id: x.id,
        partNo: x.partNo,
        reasonCode: x.reasonCode,
        reasonName: x.reasonName,
        changeAmount: x.changeAmount,
      }));
  }

  getSpecialPriceRows(importId: string, partNoPrefix6: string): Array<Record<string, unknown>> {
    return specialPriceRowsMock
      .filter((x) => x.importId === importId && x.partNoPrefix6 === partNoPrefix6)
      .map((x) => ({
        id: x.id,
        partNo: x.partNo,
        applyDate: x.applyDate,
        price: x.price,
        supplierCode: x.supplierCode,
      }));
  }
}

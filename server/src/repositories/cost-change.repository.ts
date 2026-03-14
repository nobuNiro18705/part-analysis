import {
  costChangeRowsMock,
  importHistoryMock,
  workRecordsMock,
} from '../config/mock-data';
import type {
  CostChangeRowDto,
  GridFilter,
} from '../models/dto/cost-change.dto';

export type CostChangeSearchRepositoryParams = {
  importId: string;
  offset: number;
  limit: number;
  sortColumn: string;
  sortOrder: 'asc' | 'desc';
  filters: GridFilter[];
};

type LatestWorkRecord = {
  latestJudgement?: 'MASTER_FIX' | 'NO_FIX';
  latestSummary?: string;
};

export class CostChangeRepository {
  resolveActiveImportId(targetMonth: string, dataType: 'costChange'): string | null {
    const active = importHistoryMock.find(
      (x) => x.targetMonth === targetMonth && x.dataType === dataType && x.active,
    );
    return active?.importId ?? null;
  }

  search(params: CostChangeSearchRepositoryParams): {
    totalCount: number;
    filteredCount: number;
    rows: CostChangeRowDto[];
  } {
    const baseRows = costChangeRowsMock.filter((x) => x.importId === params.importId);
    const totalCount = baseRows.length;

    const filteredRows = baseRows.filter((row) =>
      params.filters.every((filter) => this.matchFilter(row, filter)),
    );

    const sorted = [...filteredRows].sort((a, b) =>
      this.compareByColumn(a, b, params.sortColumn, params.sortOrder),
    );

    const page = sorted.slice(params.offset, params.offset + params.limit);
    const rows = page.map((row) => ({
      id: row.id,
      partNo: row.partNo,
      partNoPrefix6: row.partNoPrefix6,
      orderNo: row.orderNo,
      inspectionDate: row.inspectionDate,
      differenceAmount: row.differenceAmount,
      supplierCode: row.supplierCode,
      ...this.getLatestWorkRecord(row.partNo),
    }));

    return {
      totalCount,
      filteredCount: filteredRows.length,
      rows,
    };
  }

  getSummary(params: {
    importId: string;
    filters: GridFilter[];
  }): {
    totalCount: number;
    filteredCount: number;
    rangeCounts: {
      gte100000: number;
      gte10000Lt100000: number;
      gte1000Lt10000: number;
    };
  } {
    const baseRows = costChangeRowsMock.filter((x) => x.importId === params.importId);
    const totalCount = baseRows.length;

    const filteredRows = baseRows.filter((row) =>
      params.filters.every((filter) => this.matchFilter(row, filter)),
    );

    const rangeCounts = {
      gte100000: filteredRows.filter((x) => x.differenceAmount >= 100000).length,
      gte10000Lt100000: filteredRows.filter(
        (x) => x.differenceAmount >= 10000 && x.differenceAmount < 100000,
      ).length,
      gte1000Lt10000: filteredRows.filter(
        (x) => x.differenceAmount >= 1000 && x.differenceAmount < 10000,
      ).length,
    };

    return {
      totalCount,
      filteredCount: filteredRows.length,
      rangeCounts,
    };
  }

  private getLatestWorkRecord(partNo: string): LatestWorkRecord {
    const latest = workRecordsMock
      .filter((x) => x.partNo === partNo)
      .sort((a, b) => {
        const wd = b.workDate.localeCompare(a.workDate);
        if (wd !== 0) return wd;
        return b.createdAt.localeCompare(a.createdAt);
      })[0];

    if (!latest) return {};

    return {
      latestJudgement: latest.judgement,
      latestSummary: latest.summary,
    };
  }

  private matchFilter(row: Record<string, unknown>, filter: GridFilter): boolean {
    const value = row[filter.column as keyof typeof row];

    if (filter.operator === 'eq') {
      return String(value ?? '') === String(filter.value);
    }

    if (filter.operator === 'contains') {
      return String(value ?? '').includes(String(filter.value));
    }

    if (filter.operator === 'gte') {
      return Number(value ?? Number.NaN) >= Number(filter.value);
    }

    if (filter.operator === 'lte') {
      return Number(value ?? Number.NaN) <= Number(filter.value);
    }

    return false;
  }

  private compareByColumn(
    a: Record<string, unknown>,
    b: Record<string, unknown>,
    sortColumn: string,
    sortOrder: 'asc' | 'desc',
  ): number {
    const av = a[sortColumn] as string | number | undefined;
    const bv = b[sortColumn] as string | number | undefined;

    const dir = sortOrder === 'asc' ? 1 : -1;

    if (typeof av === 'number' && typeof bv === 'number') {
      return (av - bv) * dir;
    }

    return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
  }
}

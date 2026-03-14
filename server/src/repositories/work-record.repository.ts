import { workRecordsMock } from '../config/mock-data';
import type {
  WorkRecordCreateRequestDto,
  WorkRecordItemDto,
} from '../models/dto/work-record.dto';

export class WorkRecordRepository {
  listByPartNo(partNo: string): WorkRecordItemDto[] {
    return workRecordsMock
      .filter((x) => x.partNo === partNo)
      .sort((a, b) => {
        const wd = b.workDate.localeCompare(a.workDate);
        if (wd !== 0) return wd;
        return b.createdAt.localeCompare(a.createdAt);
      })
      .map((x) => ({
        recordId: x.recordId,
        workDate: x.workDate,
        judgement: x.judgement,
        summary: x.summary,
        detail: x.detail,
        masterFixDetail: x.masterFixDetail as WorkRecordItemDto['masterFixDetail'],
        errorDetail: x.errorDetail as WorkRecordItemDto['errorDetail'],
        createdAt: x.createdAt,
      }));
  }

  create(request: WorkRecordCreateRequestDto): { recordId: number } {
    const nextId = Math.max(0, ...workRecordsMock.map((x) => x.recordId)) + 1;

    workRecordsMock.push({
      recordId: nextId,
      partNo: request.partNo,
      workDate: request.workDate,
      judgement: request.judgement,
      summary: request.summary,
      detail: request.detail,
      masterFixDetail: request.masterFixDetail ?? null,
      errorDetail: request.errorDetail ?? null,
      createdAt: new Date().toISOString(),
    });

    return { recordId: nextId };
  }
}

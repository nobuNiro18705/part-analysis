import type { WorkRecordListResponseDto } from '../../models/dto/work-record.dto';
import { WorkRecordRepository } from '../../repositories/work-record.repository';

export class ListWorkRecordsService {
  constructor(private readonly repository = new WorkRecordRepository()) {}

  execute(partNo: string): WorkRecordListResponseDto {
    return {
      partNo,
      records: this.repository.listByPartNo(partNo),
    };
  }
}

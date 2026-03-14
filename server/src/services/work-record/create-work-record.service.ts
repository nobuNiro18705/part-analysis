import type { WorkRecordCreateRequestDto } from '../../models/dto/work-record.dto';
import { WorkRecordRepository } from '../../repositories/work-record.repository';

export class CreateWorkRecordService {
  constructor(private readonly repository = new WorkRecordRepository()) {}

  execute(request: WorkRecordCreateRequestDto): { recordId: number; message: string } {
    this.validate(request);

    const created = this.repository.create(request);

    return {
      recordId: created.recordId,
      message: '作業記録を登録しました',
    };
  }

  private validate(request: WorkRecordCreateRequestDto): void {
    if (!request.partNo) throw new Error('partNo is required');
    if (!request.workDate) throw new Error('workDate is required');
    if (!request.judgement) throw new Error('judgement is required');
    if (!request.summary) throw new Error('summary is required');
    if (!request.detail) throw new Error('detail is required');

    if (request.judgement === 'MASTER_FIX' && !request.masterFixDetail) {
      throw new Error('masterFixDetail is required when judgement=MASTER_FIX');
    }

    if (request.judgement === 'NO_FIX' && !request.errorDetail) {
      throw new Error('errorDetail is required when judgement=NO_FIX');
    }
  }
}

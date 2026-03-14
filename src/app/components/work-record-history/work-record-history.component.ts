import type { WorkRecordItem } from '../../models/api-types';
import { WorkRecordApiService } from '../../services/work-record-api.service';

export class WorkRecordHistoryComponent {
  partNo = '';
  records: WorkRecordItem[] = [];

  private readonly api = new WorkRecordApiService();

  async reload(): Promise<void> {
    if (!this.partNo) return;

    const result = await this.api.getRecordsByPartNo(this.partNo);
    this.records = result.records;
  }

  getDetailView(record: WorkRecordItem): Record<string, unknown> | '詳細なし' {
    if (record.judgement === 'MASTER_FIX') {
      return record.masterFixDetail ?? '詳細なし';
    }

    return record.errorDetail ?? '詳細なし';
  }
}

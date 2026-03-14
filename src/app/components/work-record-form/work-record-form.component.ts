import type { JudgementType } from '../../models/api-types';
import { WorkRecordApiService } from '../../services/work-record-api.service';

export class WorkRecordFormComponent {
  partNo = '';
  workDate = '';
  judgement: JudgementType = 'MASTER_FIX';
  summary = '';
  detail = '';

  masterFixDetail: Record<string, unknown> = {};
  errorDetail: Record<string, unknown> = {};

  private readonly api = new WorkRecordApiService();

  async submit(): Promise<void> {
    this.validate();

    await this.api.createRecord({
      partNo: this.partNo,
      workDate: this.workDate,
      judgement: this.judgement,
      summary: this.summary,
      detail: this.detail,
      masterFixDetail: this.judgement === 'MASTER_FIX' ? this.masterFixDetail : undefined,
      errorDetail: this.judgement === 'NO_FIX' ? this.errorDetail : undefined,
    });

    if (window.opener && !window.opener.closed) {
      window.opener.postMessage(
        {
          type: 'WORK_RECORD_UPDATED',
          partNo: this.partNo,
        },
        '*',
      );
    }
  }

  private validate(): void {
    if (!this.partNo) throw new Error('partNo is required');
    if (!this.workDate) throw new Error('workDate is required');
    if (!this.summary) throw new Error('summary is required');
    if (!this.detail) throw new Error('detail is required');

    if (this.judgement === 'MASTER_FIX' && Object.keys(this.masterFixDetail).length === 0) {
      throw new Error('masterFixDetail is required when judgement=MASTER_FIX');
    }

    if (this.judgement === 'NO_FIX' && Object.keys(this.errorDetail).length === 0) {
      throw new Error('errorDetail is required when judgement=NO_FIX');
    }
  }
}

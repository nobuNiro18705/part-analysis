import type { WorkRecordListResponse } from '../models/api-types';

export type WorkRecordCreateRequest = {
  partNo: string;
  workDate: string;
  judgement: 'MASTER_FIX' | 'NO_FIX';
  summary: string;
  detail: string;
  masterFixDetail?: Record<string, unknown>;
  errorDetail?: Record<string, unknown>;
};

export class WorkRecordApiService {
  constructor(private readonly baseUrl = '/api/work-record') {}

  async getRecordsByPartNo(partNo: string): Promise<WorkRecordListResponse> {
    const response = await fetch(`${this.baseUrl}/list?partNo=${encodeURIComponent(partNo)}`);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return (await response.json()) as WorkRecordListResponse;
  }

  async createRecord(request: WorkRecordCreateRequest): Promise<{ recordId: number; message: string }> {
    const response = await fetch(`${this.baseUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return (await response.json()) as { recordId: number; message: string };
  }
}

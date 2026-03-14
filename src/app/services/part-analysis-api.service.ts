import type { PartAnalysisResponse } from '../models/api-types';

export class PartAnalysisApiService {
  constructor(private readonly baseUrl = '/api/part-analysis') {}

  async getAll(params: {
    targetMonth: string;
    partNo: string;
  }): Promise<PartAnalysisResponse> {
    const response = await fetch(`${this.baseUrl}/all`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return (await response.json()) as PartAnalysisResponse;
  }
}

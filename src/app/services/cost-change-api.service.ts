import type {
  CostChangeSearchRequest,
  CostChangeSearchResponse,
  CostChangeSummaryResponse,
  GridFilter,
} from '../models/api-types';

export class CostChangeApiService {
  constructor(private readonly baseUrl = '/api/cost-change') {}

  async searchList(request: CostChangeSearchRequest): Promise<CostChangeSearchResponse> {
    return this.postJson<CostChangeSearchResponse>('/search', request);
  }

  async getSummary(params: {
    targetMonth: string;
    importId?: string;
    filters?: GridFilter[];
  }): Promise<CostChangeSummaryResponse> {
    return this.postJson<CostChangeSummaryResponse>('/summary', params);
  }

  private async postJson<T>(path: string, body: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return (await response.json()) as T;
  }
}

import type {
  ApiErrorResponse,
  ImportDataType,
  ImportHistoryResponse,
  ImportUploadRequest,
  ImportUploadResponse,
} from '../models/api-types';

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly payload?: ApiErrorResponse,
  ) {
    super(message);
  }
}

export class ImportApiService {
  constructor(private readonly baseUrl = '/api/import') {}

  async upload(request: ImportUploadRequest): Promise<ImportUploadResponse> {
    const response = await fetch(`${this.baseUrl}/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => undefined)) as ApiErrorResponse | undefined;
      throw new ApiRequestError(payload?.message ?? `API error: ${response.status}`, payload);
    }

    return (await response.json()) as ImportUploadResponse;
  }

  async getImportHistory(
    dataType: ImportDataType,
    targetMonth: string,
  ): Promise<ImportHistoryResponse> {
    const response = await fetch(
      `${this.baseUrl}/history?dataType=${encodeURIComponent(dataType)}&targetMonth=${encodeURIComponent(targetMonth)}`,
    );

    if (!response.ok) {
      const payload = (await response.json().catch(() => undefined)) as ApiErrorResponse | undefined;
      throw new ApiRequestError(payload?.message ?? `API error: ${response.status}`, payload);
    }

    return (await response.json()) as ImportHistoryResponse;
  }
}

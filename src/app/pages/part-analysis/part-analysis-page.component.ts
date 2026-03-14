import type { PartAnalysisResponse } from '../../models/api-types';
import { PartAnalysisApiService } from '../../services/part-analysis-api.service';

export class PartAnalysisPageComponent {
  targetMonth = '';
  partNo = '';
  partNoPrefix6 = '';

  data?: PartAnalysisResponse;

  private readonly api = new PartAnalysisApiService();

  async initializeFromUrl(url = window.location.href): Promise<void> {
    const params = new URL(url).searchParams;

    this.targetMonth = params.get('targetMonth') ?? '';
    this.partNo = params.get('partNo') ?? '';
    this.partNoPrefix6 = this.partNo.slice(0, 6);

    if (!this.targetMonth || !this.partNo) {
      return;
    }

    this.data = await this.api.getAll({
      targetMonth: this.targetMonth,
      partNo: this.partNo,
    });
  }
}

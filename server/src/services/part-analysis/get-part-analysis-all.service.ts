import type {
  PartAnalysisRequestDto,
  PartAnalysisResponseDto,
} from '../../models/dto/part-analysis.dto';
import { PartAnalysisRepository } from '../../repositories/part-analysis.repository';
import { PartAnalysisMapper } from '../../mappers/part-analysis.mapper';

export class GetPartAnalysisAllService {
  constructor(
    private readonly repository = new PartAnalysisRepository(),
    private readonly mapper = new PartAnalysisMapper(),
  ) {}

  execute(request: PartAnalysisRequestDto): PartAnalysisResponseDto {
    const partNoPrefix6 = request.partNo.slice(0, 6);

    const costChangeImportId = this.resolveImportId(request.targetMonth, 'costChange');
    const priceHistoryImportId = this.resolveImportId(request.targetMonth, 'priceHistory');
    const priceChangeReasonImportId = this.resolveImportId(
      request.targetMonth,
      'priceChangeReason',
    );
    const specialPriceImportId = this.resolveImportId(request.targetMonth, 'specialPrice');

    const costChangeRows = this.repository.getCostChangeRows(costChangeImportId, partNoPrefix6);
    const priceHistoryRows = this.repository.getPriceHistoryRows(
      priceHistoryImportId,
      partNoPrefix6,
    );
    const priceChangeReasonRows = this.repository.getPriceChangeReasonRows(
      priceChangeReasonImportId,
      partNoPrefix6,
    );
    const specialPriceRows = this.repository.getSpecialPriceRows(
      specialPriceImportId,
      partNoPrefix6,
    );

    return this.mapper.toResponse({
      targetMonth: request.targetMonth,
      partNo: request.partNo,
      partNoPrefix6,
      costChange: {
        count: costChangeRows.length,
        rows: costChangeRows,
      },
      priceHistory: {
        count: priceHistoryRows.length,
        rows: priceHistoryRows,
      },
      priceChangeReason: {
        count: priceChangeReasonRows.length,
        rows: priceChangeReasonRows,
      },
      specialPrice: {
        count: specialPriceRows.length,
        rows: specialPriceRows,
      },
    });
  }

  private resolveImportId(
    targetMonth: string,
    dataType: 'costChange' | 'priceHistory' | 'priceChangeReason' | 'specialPrice',
  ): string {
    const importId = this.repository.resolveActiveImportId(targetMonth, dataType);
    if (!importId) {
      throw new Error(`active import not found: targetMonth=${targetMonth}, dataType=${dataType}`);
    }
    return importId;
  }
}

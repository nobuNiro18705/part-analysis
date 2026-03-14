import type {
  CostChangeSearchResponseDto,
  CostChangeSummaryResponseDto,
} from '../models/dto/cost-change.dto';

export class CostChangeMapper {
  toSearchResponse(input: CostChangeSearchResponseDto): CostChangeSearchResponseDto {
    return input;
  }

  toSummaryResponse(input: CostChangeSummaryResponseDto): CostChangeSummaryResponseDto {
    return input;
  }
}

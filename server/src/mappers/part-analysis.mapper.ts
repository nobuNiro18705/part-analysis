import type { PartAnalysisResponseDto } from '../models/dto/part-analysis.dto';

export class PartAnalysisMapper {
  toResponse(input: PartAnalysisResponseDto): PartAnalysisResponseDto {
    return input;
  }
}

import type { CostChangeSummaryResponse } from '../../models/api-types';

export class ScreeningSummaryComponent {
  summary?: CostChangeSummaryResponse;
  collapsed = false;

  toggle(): void {
    this.collapsed = !this.collapsed;
  }
}

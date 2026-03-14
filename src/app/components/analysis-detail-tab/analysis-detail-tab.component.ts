export class AnalysisDetailTabComponent {
  datasetType: 'costChange' | 'priceHistory' | 'priceChangeReason' | 'specialPrice' =
    'costChange';
  rows: Array<Record<string, unknown>> = [];
}

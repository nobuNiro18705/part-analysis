import type { GridFilter } from '../../models/api-types';

export class DataGridComponent {
  rows: Array<Record<string, unknown>> = [];
  filters: GridFilter[] = [];
  selectedRowIndexes: number[] = [];
  selectedColumns: string[] = [];

  onFilterChanged?: (filters: GridFilter[]) => void;
  onSortChanged?: (sortColumn: string, sortOrder: 'asc' | 'desc') => void;
  onRowSelected?: (row: Record<string, unknown>) => void;

  selectRange(rowIndexes: number[], columns: string[]): void {
    this.selectedRowIndexes = rowIndexes;
    this.selectedColumns = columns;
  }

  buildClipboardText(): string {
    if (this.selectedRowIndexes.length === 0 || this.selectedColumns.length === 0) {
      return '';
    }

    return this.selectedRowIndexes
      .map((rowIndex) => {
        const row = this.rows[rowIndex] ?? {};
        return this.selectedColumns.map((key) => String(row[key] ?? '')).join('\\t');
      })
      .join('\\n');
  }

  async copySelection(): Promise<void> {
    const text = this.buildClipboardText();
    if (!text) return;

    await navigator.clipboard.writeText(text);
  }
}

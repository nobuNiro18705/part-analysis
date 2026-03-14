export class CopyToolbarComponent {
  copyHint = '選択範囲を Ctrl+C でコピー';
  onCopyRequested?: () => Promise<void> | void;

  async copy(): Promise<void> {
    if (!this.onCopyRequested) return;
    await this.onCopyRequested();
  }
}

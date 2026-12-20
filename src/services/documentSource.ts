import { MarkdownView } from 'obsidian';
import type { App, TFile } from 'obsidian';

export interface MarkdownDocument {
  file: TFile;
  markdown: string;
}

/** Keep sidebar actions tied to the most recently used editor, including unsaved edits. */
export function getCurrentDocument(app: App): MarkdownDocument | null {
  const activeView = app.workspace.getActiveViewOfType(MarkdownView);
  const recentView = app.workspace.getMostRecentLeaf()?.view;
  const markdownLeaves = app.workspace.getLeavesOfType('markdown');
  const view = activeView
    || (recentView instanceof MarkdownView ? recentView : null)
    || (markdownLeaves.length === 1 && markdownLeaves[0].view instanceof MarkdownView
      ? markdownLeaves[0].view : null);

  if (!view?.file) return null;
  return { file: view.file, markdown: view.getViewData() };
}

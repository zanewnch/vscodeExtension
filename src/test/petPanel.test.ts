import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { renderPetPanel } from '../webview/petPanel';

describe('renderPetPanel', () => {
  it('renders pet stats, inventory, quests, achievements, and actions', () => {
    const html = renderPetPanel({ cspSource: 'vscode-resource:' } as never, createDefaultPetState());

    expect(html).toContain('Pixel');
    expect(html).toContain('Hunger');
    expect(html).toContain('Dried fish');
    expect(html).toContain('Write 10 times');
    expect(html).toContain('First feed');
    expect(html).toContain('data-action="feed"');
    expect(html).toContain('data-action="play"');
    expect(html).toContain('data-action="rest"');
  });
});

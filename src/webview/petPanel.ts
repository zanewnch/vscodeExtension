import type { Uri, Webview, WebviewView } from 'vscode';
import * as vscode from 'vscode';
import type { PetState } from '../model';

export type WebviewAction = 'feed' | 'play' | 'rest';

export interface PetPanelCallbacks {
  onAction(action: WebviewAction): Promise<void>;
}

export class PetPanelProvider implements vscode.WebviewViewProvider {
  static readonly viewType = 'pixelCodePet.panel';

  private view?: WebviewView;

  constructor(
    private readonly extensionUri: Uri,
    private readonly getState: () => PetState,
    private readonly callbacks: PetPanelCallbacks
  ) {}

  resolveWebviewView(webviewView: WebviewView): void {
    this.view = webviewView;
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this.extensionUri]
    };

    webviewView.webview.onDidReceiveMessage(async (message: { type?: WebviewAction }) => {
      if (message.type === 'feed' || message.type === 'play' || message.type === 'rest') {
        await this.callbacks.onAction(message.type);
      }
    });

    this.refresh();
  }

  refresh(): void {
    if (!this.view) {
      return;
    }

    this.view.webview.html = renderPetPanel(this.view.webview, this.getState());
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function statBar(label: string, value: number): string {
  const safeValue = Math.max(0, Math.min(100, value));
  return `
    <div class="stat">
      <div class="stat-label"><span>${label}</span><strong>${safeValue}</strong></div>
      <div class="track"><div class="fill" style="width:${safeValue}%"></div></div>
    </div>
  `;
}

export function renderPetPanel(webview: Webview, state: PetState): string {
  const nonce = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const questItems = state.quests
    .map(
      (quest) => `
        <li class="${quest.completed ? 'done' : ''}">
          <span>${escapeHtml(quest.title)}</span>
          <strong>${quest.progress}/${quest.target}</strong>
        </li>
      `
    )
    .join('');
  const achievements = [
    ['firstFeed', 'First feed'],
    ['level2', 'Reach level 2'],
    ['firstDailyQuest', 'First daily quest']
  ]
    .map(([id, title]) => {
      const unlocked = state.achievements.unlocked.includes(id as never);
      return `<li class="${unlocked ? 'done' : ''}"><span>${title}</span><strong>${unlocked ? 'Unlocked' : 'Locked'}</strong></li>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pixel Code Pet</title>
  <style>
    :root {
      --bg: #151310;
      --panel: #211d18;
      --panel-2: #2d271f;
      --text: #fff4d6;
      --muted: #b7a987;
      --accent: #79d68c;
      --hot: #f6b44b;
      --line: #4b3f31;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px;
      color: var(--text);
      background:
        linear-gradient(135deg, rgba(121, 214, 140, 0.08), transparent 34%),
        repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 4px),
        var(--bg);
      font-family: "Cascadia Code", Consolas, monospace;
    }
    .shell { display: grid; gap: 14px; }
    .hero {
      border: 2px solid var(--line);
      background: var(--panel);
      padding: 16px;
      box-shadow: 4px 4px 0 #0b0a08;
    }
    .pet-row { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: center; }
    .cat {
      height: 96px;
      display: grid;
      place-items: center;
      font-size: 56px;
      background: var(--panel-2);
      border: 2px solid var(--line);
      image-rendering: pixelated;
      animation: bob 1.8s steps(2, end) infinite;
    }
    h1 { margin: 0 0 8px; font-size: 20px; line-height: 1.2; }
    .meta { color: var(--muted); font-size: 12px; }
    .stats, .card { border: 2px solid var(--line); background: var(--panel); padding: 12px; }
    .stat { display: grid; gap: 5px; margin-bottom: 10px; }
    .stat:last-child { margin-bottom: 0; }
    .stat-label { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); }
    .track { height: 10px; background: #0f0d0b; border: 1px solid var(--line); }
    .fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--hot)); }
    .actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    button {
      min-height: 34px;
      color: #17120d;
      background: var(--hot);
      border: 0;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 3px 3px 0 #0b0a08;
    }
    button:hover { transform: translate(1px, 1px); box-shadow: 2px 2px 0 #0b0a08; }
    h2 { margin: 0 0 10px; font-size: 13px; color: var(--accent); text-transform: uppercase; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 7px; }
    li { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--muted); }
    li.done { color: var(--text); }
    .inventory { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .item { background: var(--panel-2); border: 1px solid var(--line); padding: 8px; text-align: center; font-size: 12px; }
    .item strong { display: block; margin-top: 4px; color: var(--text); }
    @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  </style>
</head>
<body>
  <main class="shell">
    <section class="hero">
      <div class="pet-row">
        <div class="cat">🐱</div>
        <div>
          <h1>${escapeHtml(state.pet.name)}</h1>
          <div class="meta">Pixel cat · Lv. ${state.pet.level} · ${state.pet.xp}/100 XP</div>
        </div>
      </div>
    </section>
    <section class="stats">
      ${statBar('Hunger', state.pet.hunger)}
      ${statBar('Happiness', state.pet.happiness)}
      ${statBar('Energy', state.pet.energy)}
    </section>
    <section class="actions">
      <button data-action="feed">Feed</button>
      <button data-action="play">Play</button>
      <button data-action="rest">Rest</button>
    </section>
    <section class="card">
      <h2>Inventory</h2>
      <div class="inventory">
        <div class="item">Dried fish<strong>${state.inventory.driedFish}</strong></div>
        <div class="item">Yarn ball<strong>${state.inventory.yarnBall}</strong></div>
        <div class="item">Coffee bed<strong>${state.inventory.coffeeBed}</strong></div>
      </div>
    </section>
    <section class="card">
      <h2>Daily quests</h2>
      <ul>${questItems}</ul>
    </section>
    <section class="card">
      <h2>Achievements</h2>
      <ul>${achievements}</ul>
    </section>
  </main>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    document.querySelectorAll('[data-action]').forEach((button) => {
      button.addEventListener('click', () => {
        vscode.postMessage({ type: button.dataset.action });
      });
    });
  </script>
</body>
</html>`;
}

import * as vscode from 'vscode';
import { unlockEligibleAchievements } from './achievementEngine';
import { applyDecay, feedPet, gainXp, playWithPet, restPet } from './petEngine';
import { PetStore } from './petStore';
import { progressQuest, resetDailyQuestsIfNeeded } from './questEngine';
import { PetPanelProvider, type WebviewAction } from './webview/petPanel';

const COMMANDS = {
  openPanel: 'pixelCodePet.openPanel',
  feed: 'pixelCodePet.feed',
  play: 'pixelCodePet.play',
  rest: 'pixelCodePet.rest',
  rename: 'pixelCodePet.rename'
} as const;

export function activate(context: vscode.ExtensionContext): void {
  const store = new PetStore(context.globalState);
  const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);

  let panelProvider: PetPanelProvider;

  const refresh = () => {
    const state = store.getState();
    statusBar.text = `$(heart) ${state.pet.name} Lv.${state.pet.level} 🍗${state.pet.hunger} 😊${state.pet.happiness} ⚡${state.pet.energy}`;
    statusBar.tooltip = 'Open Pixel Code Pet';
    statusBar.command = COMMANDS.openPanel;
    statusBar.show();
    panelProvider?.refresh();
  };

  const saveState = async (updater: Parameters<PetStore['update']>[0]) => {
    await store.update((state) => unlockEligibleAchievements(updater(resetDailyQuestsIfNeeded(applyDecay(state))), {}));
    refresh();
  };

  const runPetAction = async (action: WebviewAction) => {
    await saveState((state) => {
      if (action === 'feed') {
        return unlockEligibleAchievements(progressQuest(feedPet(state), 'feed1', 1), { feedCount: 1 });
      }
      if (action === 'play') {
        return playWithPet(state);
      }
      return restPet(state);
    });
  };

  panelProvider = new PetPanelProvider(context.extensionUri, () => store.getState(), {
    onAction: runPetAction
  });

  context.subscriptions.push(
    statusBar,
    vscode.window.registerWebviewViewProvider(PetPanelProvider.viewType, panelProvider),
    vscode.commands.registerCommand(COMMANDS.openPanel, async () => {
      await vscode.commands.executeCommand('workbench.view.extension.pixelCodePet');
    }),
    vscode.commands.registerCommand(COMMANDS.feed, () => runPetAction('feed')),
    vscode.commands.registerCommand(COMMANDS.play, () => runPetAction('play')),
    vscode.commands.registerCommand(COMMANDS.rest, () => runPetAction('rest')),
    vscode.commands.registerCommand(COMMANDS.rename, async () => {
      const current = store.getState().pet.name;
      const name = await vscode.window.showInputBox({
        title: 'Rename pet',
        value: current,
        validateInput: (value) => (value.trim().length === 0 ? 'Name is required' : undefined)
      });

      if (!name) {
        return;
      }

      await store.update((state) => ({
        ...state,
        pet: { ...state.pet, name: name.trim().slice(0, 24) }
      }));
      refresh();
    }),
    vscode.workspace.onDidChangeTextDocument(() =>
      saveState((state) => unlockEligibleAchievements(progressQuest(gainXp(state, 2), 'write10', 1), {}))
    ),
    vscode.workspace.onDidSaveTextDocument(() =>
      saveState((state) => unlockEligibleAchievements(progressQuest(gainXp(state, 5), 'save5', 1), {}))
    ),
    vscode.window.onDidChangeActiveTextEditor(() =>
      saveState((state) => unlockEligibleAchievements(gainXp(state, 1), {}))
    )
  );

  refresh();
}

export function deactivate(): void {}

# VS Code Pet Extension Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a TypeScript VS Code extension with a status bar pet and side panel game loop.

**Architecture:** The extension host owns all game logic and persistence. The webview only renders state and sends action messages. Engine modules are pure TypeScript and covered by unit tests.

**Tech Stack:** TypeScript, VS Code Extension API, esbuild, vitest, HTML/CSS/JS webview assets.

---

## File Structure

- `package.json`: extension manifest, scripts, commands, dependencies.
- `tsconfig.json`: TypeScript compiler config.
- `vitest.config.ts`: unit test config.
- `src/extension.ts`: activation, commands, status bar, webview provider, VS Code event listeners.
- `src/model.ts`: shared item, pet, quest, achievement, and state types.
- `src/defaultState.ts`: default state factory and constants.
- `src/petEngine.ts`: XP, leveling, stat decay, feed/play/rest.
- `src/questEngine.ts`: daily quest progress and reset.
- `src/achievementEngine.ts`: achievement unlocks.
- `src/inventoryEngine.ts`: item add/use helpers.
- `src/petStore.ts`: VS Code memento persistence wrapper.
- `src/webview/petPanel.ts`: webview HTML and message wiring.
- `src/test/*.test.ts`: engine/store tests.
- `src/test/mockMemento.ts`: mock VS Code memento.
- `.vscode/launch.json`: extension debug launch.
- `.vscode/extensions.json`: recommended extensions.
- `README.md`: usage summary.

## Tasks

### Task 1: Scaffold Extension Project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `.vscode/launch.json`
- Create: `.vscode/extensions.json`
- Create: `README.md`

- [ ] Create the VS Code extension manifest with commands, activation events, and build/test scripts.
- [ ] Add TypeScript and vitest config.
- [ ] Add debug config for Extension Development Host.
- [ ] Run `npm install`.
- [ ] Run `npm test`; expected failure until tests exist or no tests are present.
- [ ] Commit scaffold.

### Task 2: Add State Model and Defaults

**Files:**
- Create: `src/model.ts`
- Create: `src/defaultState.ts`
- Test: `src/test/defaultState.test.ts`

- [ ] Write tests proving default pet, inventory, quests, achievements, and timestamps exist.
- [ ] Implement shared types and default state factory.
- [ ] Run `npm test`; expected pass.
- [ ] Commit model and defaults.

### Task 3: Implement Core Pet Engine

**Files:**
- Create: `src/petEngine.ts`
- Test: `src/test/petEngine.test.ts`

- [ ] Write tests for XP gain, level up, stat decay, feed, play, and rest.
- [ ] Implement pure pet engine functions.
- [ ] Run `npm test`; expected pass.
- [ ] Commit pet engine.

### Task 4: Implement Inventory, Quest, and Achievement Engines

**Files:**
- Create: `src/inventoryEngine.ts`
- Create: `src/questEngine.ts`
- Create: `src/achievementEngine.ts`
- Test: `src/test/inventoryEngine.test.ts`
- Test: `src/test/questEngine.test.ts`
- Test: `src/test/achievementEngine.test.ts`

- [ ] Write tests for item consumption, daily quest progress/reset, and achievement unlocks.
- [ ] Implement engine functions.
- [ ] Run `npm test`; expected pass.
- [ ] Commit game systems.

### Task 5: Implement Persistence Store

**Files:**
- Create: `src/petStore.ts`
- Create: `src/test/mockMemento.ts`
- Test: `src/test/petStore.test.ts`

- [ ] Write tests for default load, saved load, update, and invalid state fallback.
- [ ] Implement `PetStore`.
- [ ] Run `npm test`; expected pass.
- [ ] Commit persistence.

### Task 6: Implement Status Bar, Commands, and Activity Events

**Files:**
- Create: `src/extension.ts`
- Modify: `package.json`

- [ ] Register `Pet: Open Panel`, `Pet: Feed`, `Pet: Play`, `Pet: Rest`, and `Pet: Rename`.
- [ ] Register status bar item that opens the panel.
- [ ] Track text changes, saves, and editor changes for XP and quest progress.
- [ ] Run `npm run compile`; expected pass.
- [ ] Commit extension host integration.

### Task 7: Implement Side Panel Webview

**Files:**
- Create: `src/webview/petPanel.ts`
- Modify: `src/extension.ts`

- [ ] Render pixel cat, level/XP, stat bars, actions, inventory, quests, and achievements.
- [ ] Send `feed`, `play`, and `rest` messages to the extension host.
- [ ] Refresh webview after state changes.
- [ ] Run `npm run compile`; expected pass.
- [ ] Commit webview.

### Task 8: Final Verification

**Files:**
- Modify: `README.md`

- [ ] Run `npm test`; expected pass.
- [ ] Run `npm run compile`; expected pass.
- [ ] Run `npm run package`; expected pass.
- [ ] Update README with launch and usage instructions.
- [ ] Commit final polish.

## Self-Review

Spec coverage:

- Status bar: Task 6.
- Side panel webview: Task 7.
- Pixel cat and game loop: Tasks 2, 3, 7.
- XP, level, decay, actions: Task 3.
- Inventory, quests, achievements: Task 4.
- Persistence through `globalState`: Task 5 and Task 6.
- Commands: Task 6.
- Tests: Tasks 2-5 and Task 8.

Placeholder scan: no placeholders, TBDs, or deferred behavior.

Type consistency: all tasks use the same `PetState` model and pure engine modules.

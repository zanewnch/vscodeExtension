# VS Code Pet Extension Design

## Goal

Build an entertainment-focused VS Code extension where the user raises a pixel cat while coding. The first version should feel game-like, but keep content small so the core loop can ship.

## First Release Scope

The extension has two main surfaces:

- Status Bar: compact pet state, level, and quick entry to the panel.
- Side Panel Webview: main pet screen with actions, stats, inventory, daily quests, and achievements.

The first pet is one pixel cat. More pets are out of scope for the first release.

## Core Loop

The pet has level, XP, hunger, happiness, and energy. Coding activity grants small XP rewards. Player actions change pet stats:

- Feed: increases hunger using a food item.
- Play: increases happiness and may cost energy.
- Rest: restores energy.

Stats decay over time based on the last recorded decay timestamp. State is saved in VS Code `globalState`, so progress persists across sessions.

## Game Systems

Daily quests provide short goals:

- Write 10 times.
- Save 5 times.
- Feed once.

Achievements are one-time unlocks:

- First feed.
- Reach level 2.
- Complete the first daily quest.

Inventory starts with three item types:

- Dried fish: feed item.
- Yarn ball: play item.
- Coffee bed: rest item.

## Architecture

The extension is written in TypeScript.

Modules:

- `extension.ts`: registers commands, status bar, webview provider, and VS Code event listeners.
- `PetStore`: reads and writes persisted state through VS Code memento storage.
- `PetEngine`: handles XP, leveling, stat decay, and pet actions.
- `QuestEngine`: tracks daily quest progress and reset behavior.
- `AchievementEngine`: evaluates and unlocks achievements.
- `InventoryEngine`: adds, removes, and consumes items.
- `webview/`: renders the side panel UI and sends user actions to the extension host.

## Data Model

Pet state:

- `name`
- `species`
- `level`
- `xp`
- `hunger`
- `happiness`
- `energy`

Persistent state:

- `inventory`: item id and count.
- `quests`: daily progress and completion state.
- `achievements`: unlocked ids.
- `timestamps`: last decay and last daily reset.

## Commands

- `Pet: Open Panel`
- `Pet: Feed`
- `Pet: Play`
- `Pet: Rest`
- `Pet: Rename`

Status bar click opens the side panel. Commands update the store, then refresh the status bar and webview.

## Webview Behavior

The side panel shows:

- Pixel cat display.
- Current level and XP.
- Hunger, happiness, and energy bars.
- Feed, play, and rest buttons.
- Daily quest list.
- Inventory counts.
- Achievement unlock state.

The webview does not own game logic. It sends messages to the extension host and renders the latest state returned by the host.

## Error Handling

If persisted state is missing or invalid, the extension falls back to default state. Item use fails gracefully when count is zero. Webview messages with unknown command names are ignored.

## Testing

Unit tests cover:

- XP and level calculations.
- Stat decay.
- Feed, play, and rest effects.
- Daily quest progress and reset.
- Achievement unlock conditions.
- Inventory consumption.

Store tests use a mock memento. Extension activation gets a smoke test. Webview testing is limited to static structure in the first release.

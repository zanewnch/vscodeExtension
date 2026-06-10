# SlackWorkFlow

Raise a pixel cat while slacking off in VS Code.

The first version includes:

- Status bar pet summary.
- Side panel webview with pixel cat, stats, actions, inventory, quests, and achievements.
- XP from writing, saving, and switching active editors.
- Persistent pet progress through VS Code global state.

## Development

```powershell
npm install
npm test
npm run compile
```

Press `F5` in VS Code to open an Extension Development Host.

In the Extension Development Host, open the activity bar item named `SlackWorkFlow` or run `Pet: Open Panel`.

## Commands

- `Pet: Open Panel`
- `Pet: Feed`
- `Pet: Play`
- `Pet: Rest`
- `Pet: Rename`

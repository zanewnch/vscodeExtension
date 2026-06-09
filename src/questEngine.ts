import { DAILY_QUESTS } from './defaultState';
import type { PetState, QuestId } from './model';
import { clonePetState } from './stateUtils';

function utcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function progressQuest(state: PetState, questId: QuestId, amount: number): PetState {
  const next = clonePetState(state);
  const quest = next.quests.find((candidate) => candidate.id === questId);

  if (!quest || quest.completed) {
    return next;
  }

  quest.progress = Math.min(quest.target, quest.progress + amount);
  quest.completed = quest.progress >= quest.target;

  return next;
}

export function resetDailyQuestsIfNeeded(state: PetState, now = new Date()): PetState {
  const next = clonePetState(state);
  const lastReset = new Date(next.timestamps.lastDailyReset);

  if (utcDateKey(lastReset) === utcDateKey(now)) {
    return next;
  }

  next.quests = DAILY_QUESTS.map((quest) => ({ ...quest }));
  next.timestamps.lastDailyReset = now.toISOString();

  return next;
}

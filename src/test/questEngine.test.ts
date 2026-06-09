import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { progressQuest, resetDailyQuestsIfNeeded } from '../questEngine';

describe('questEngine', () => {
  it('tracks progress and completes a daily quest', () => {
    const state = createDefaultPetState();

    const updated = progressQuest(state, 'feed1', 1);

    expect(updated.quests.find((quest) => quest.id === 'feed1')).toMatchObject({
      progress: 1,
      completed: true
    });
  });

  it('resets daily quests on a new UTC day', () => {
    const state = createDefaultPetState(new Date('2026-06-09T00:00:00.000Z'));
    const completed = progressQuest(state, 'write10', 10);

    const reset = resetDailyQuestsIfNeeded(completed, new Date('2026-06-10T00:01:00.000Z'));

    expect(reset.quests.every((quest) => quest.progress === 0 && !quest.completed)).toBe(true);
    expect(reset.timestamps.lastDailyReset).toBe('2026-06-10T00:01:00.000Z');
  });
});

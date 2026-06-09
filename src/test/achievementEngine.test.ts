import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { unlockEligibleAchievements } from '../achievementEngine';

describe('achievementEngine', () => {
  it('unlocks first feed from feed count', () => {
    const state = createDefaultPetState();

    const updated = unlockEligibleAchievements(state, { feedCount: 1 });

    expect(updated.achievements.unlocked).toContain('firstFeed');
  });

  it('unlocks level 2 when pet reaches level 2', () => {
    const state = createDefaultPetState();
    state.pet.level = 2;

    const updated = unlockEligibleAchievements(state, {});

    expect(updated.achievements.unlocked).toContain('level2');
  });

  it('unlocks first daily quest when any quest is complete', () => {
    const state = createDefaultPetState();
    state.quests[0].completed = true;

    const updated = unlockEligibleAchievements(state, {});

    expect(updated.achievements.unlocked).toContain('firstDailyQuest');
  });
});

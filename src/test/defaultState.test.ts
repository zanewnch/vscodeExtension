import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';

describe('createDefaultPetState', () => {
  it('creates the first release pixel cat state', () => {
    const state = createDefaultPetState(new Date('2026-06-09T00:00:00.000Z'));

    expect(state.pet).toEqual({
      name: 'Pixel',
      species: 'cat',
      level: 1,
      xp: 0,
      hunger: 80,
      happiness: 75,
      energy: 70
    });
    expect(state.inventory).toEqual({
      driedFish: 3,
      yarnBall: 2,
      coffeeBed: 1
    });
    expect(state.quests).toHaveLength(3);
    expect(state.achievements.unlocked).toEqual([]);
    expect(state.timestamps.lastDecay).toBe('2026-06-09T00:00:00.000Z');
    expect(state.timestamps.lastDailyReset).toBe('2026-06-09T00:00:00.000Z');
  });
});

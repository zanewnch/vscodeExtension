import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { applyDecay, feedPet, gainXp, playWithPet, restPet } from '../petEngine';

describe('petEngine', () => {
  it('adds XP and levels up every 100 XP', () => {
    const state = createDefaultPetState();
    state.pet.xp = 90;

    const updated = gainXp(state, 25);

    expect(updated.pet.level).toBe(2);
    expect(updated.pet.xp).toBe(15);
  });

  it('decays stats once per elapsed hour', () => {
    const state = createDefaultPetState(new Date('2026-06-09T00:00:00.000Z'));

    const updated = applyDecay(state, new Date('2026-06-09T03:30:00.000Z'));

    expect(updated.pet.hunger).toBe(74);
    expect(updated.pet.happiness).toBe(72);
    expect(updated.pet.energy).toBe(67);
    expect(updated.timestamps.lastDecay).toBe('2026-06-09T03:30:00.000Z');
  });

  it('feeds the pet with dried fish', () => {
    const state = createDefaultPetState();
    state.pet.hunger = 50;

    const updated = feedPet(state);

    expect(updated.pet.hunger).toBe(75);
    expect(updated.inventory.driedFish).toBe(2);
  });

  it('plays with the pet using a yarn ball', () => {
    const state = createDefaultPetState();
    state.pet.happiness = 60;
    state.pet.energy = 30;

    const updated = playWithPet(state);

    expect(updated.pet.happiness).toBe(82);
    expect(updated.pet.energy).toBe(18);
    expect(updated.inventory.yarnBall).toBe(1);
  });

  it('rests the pet using the coffee bed', () => {
    const state = createDefaultPetState();
    state.pet.energy = 45;

    const updated = restPet(state);

    expect(updated.pet.energy).toBe(80);
    expect(updated.inventory.coffeeBed).toBe(0);
  });
});

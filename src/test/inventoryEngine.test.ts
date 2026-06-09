import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { addItem, useItem } from '../inventoryEngine';

describe('inventoryEngine', () => {
  it('adds items to inventory', () => {
    const state = createDefaultPetState();

    const updated = addItem(state, 'driedFish', 2);

    expect(updated.inventory.driedFish).toBe(5);
  });

  it('uses an item when available', () => {
    const state = createDefaultPetState();

    const result = useItem(state, 'yarnBall');

    expect(result.used).toBe(true);
    expect(result.state.inventory.yarnBall).toBe(1);
  });

  it('does not use an item when empty', () => {
    const state = createDefaultPetState();
    state.inventory.coffeeBed = 0;

    const result = useItem(state, 'coffeeBed');

    expect(result.used).toBe(false);
    expect(result.state.inventory.coffeeBed).toBe(0);
  });
});

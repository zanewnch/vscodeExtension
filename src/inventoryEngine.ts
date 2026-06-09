import type { ItemId, PetState } from './model';
import { clonePetState } from './stateUtils';

export interface UseItemResult {
  state: PetState;
  used: boolean;
}

export function addItem(state: PetState, itemId: ItemId, count: number): PetState {
  const next = clonePetState(state);
  next.inventory[itemId] += count;
  return next;
}

export function useItem(state: PetState, itemId: ItemId): UseItemResult {
  const next = clonePetState(state);

  if (next.inventory[itemId] <= 0) {
    return { state: next, used: false };
  }

  next.inventory[itemId] -= 1;
  return { state: next, used: true };
}

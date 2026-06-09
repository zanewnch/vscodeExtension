import { describe, expect, it } from 'vitest';
import { createDefaultPetState } from '../defaultState';
import { PetStore } from '../petStore';
import { MockMemento } from './mockMemento';

describe('PetStore', () => {
  it('loads default state when storage is empty', () => {
    const store = new PetStore(new MockMemento(), new Date('2026-06-09T00:00:00.000Z'));

    expect(store.getState().pet.name).toBe('Pixel');
  });

  it('persists updates', async () => {
    const memento = new MockMemento();
    const store = new PetStore(memento);

    await store.update((state) => ({
      ...state,
      pet: { ...state.pet, name: 'Mochi' }
    }));

    const reloaded = new PetStore(memento);
    expect(reloaded.getState().pet.name).toBe('Mochi');
  });

  it('falls back to default state for invalid storage', () => {
    const memento = new MockMemento();
    memento.update('pixelCodePet.state', { pet: null });

    const store = new PetStore(memento, new Date('2026-06-09T00:00:00.000Z'));

    expect(store.getState()).toEqual(createDefaultPetState(new Date('2026-06-09T00:00:00.000Z')));
  });
});

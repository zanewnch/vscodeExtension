import type { PetState } from './model';

export function clonePetState(state: PetState): PetState {
  return {
    ...state,
    pet: { ...state.pet },
    inventory: { ...state.inventory },
    quests: state.quests.map((quest) => ({ ...quest })),
    achievements: { unlocked: [...state.achievements.unlocked] },
    timestamps: { ...state.timestamps }
  };
}

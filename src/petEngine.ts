import type { ItemId, PetState } from './model';

const XP_PER_LEVEL = 100;
const HOUR_MS = 60 * 60 * 1000;

function cloneState(state: PetState): PetState {
  return {
    ...state,
    pet: { ...state.pet },
    inventory: { ...state.inventory },
    quests: state.quests.map((quest) => ({ ...quest })),
    achievements: { unlocked: [...state.achievements.unlocked] },
    timestamps: { ...state.timestamps }
  };
}

function clampStat(value: number): number {
  return Math.max(0, Math.min(100, value));
}

function consumeItem(state: PetState, itemId: ItemId): boolean {
  if (state.inventory[itemId] <= 0) {
    return false;
  }

  state.inventory[itemId] -= 1;
  return true;
}

export function gainXp(state: PetState, amount: number): PetState {
  const next = cloneState(state);
  next.pet.xp += amount;

  while (next.pet.xp >= XP_PER_LEVEL) {
    next.pet.xp -= XP_PER_LEVEL;
    next.pet.level += 1;
  }

  return next;
}

export function applyDecay(state: PetState, now = new Date()): PetState {
  const next = cloneState(state);
  const lastDecay = new Date(next.timestamps.lastDecay);
  const elapsedHours = Math.floor((now.getTime() - lastDecay.getTime()) / HOUR_MS);

  if (elapsedHours <= 0) {
    return next;
  }

  next.pet.hunger = clampStat(next.pet.hunger - elapsedHours * 2);
  next.pet.happiness = clampStat(next.pet.happiness - elapsedHours);
  next.pet.energy = clampStat(next.pet.energy - elapsedHours);
  next.timestamps.lastDecay = now.toISOString();

  return next;
}

export function feedPet(state: PetState): PetState {
  const next = cloneState(state);
  if (consumeItem(next, 'driedFish')) {
    next.pet.hunger = clampStat(next.pet.hunger + 25);
  }
  return next;
}

export function playWithPet(state: PetState): PetState {
  const next = cloneState(state);
  if (consumeItem(next, 'yarnBall')) {
    next.pet.happiness = clampStat(next.pet.happiness + 22);
    next.pet.energy = clampStat(next.pet.energy - 12);
  }
  return next;
}

export function restPet(state: PetState): PetState {
  const next = cloneState(state);
  if (consumeItem(next, 'coffeeBed')) {
    next.pet.energy = clampStat(next.pet.energy + 35);
  }
  return next;
}

import type { DailyQuest, PetState } from './model';

export const DAILY_QUESTS: DailyQuest[] = [
  { id: 'write10', title: 'Write 10 times', target: 10, progress: 0, completed: false },
  { id: 'save5', title: 'Save 5 times', target: 5, progress: 0, completed: false },
  { id: 'feed1', title: 'Feed once', target: 1, progress: 0, completed: false }
];

export function createDefaultPetState(now = new Date()): PetState {
  const timestamp = now.toISOString();

  return {
    pet: {
      name: 'Pixel',
      species: 'cat',
      level: 1,
      xp: 0,
      hunger: 80,
      happiness: 75,
      energy: 70
    },
    inventory: {
      driedFish: 3,
      yarnBall: 2,
      coffeeBed: 1
    },
    quests: DAILY_QUESTS.map((quest) => ({ ...quest })),
    achievements: {
      unlocked: []
    },
    timestamps: {
      lastDecay: timestamp,
      lastDailyReset: timestamp
    }
  };
}

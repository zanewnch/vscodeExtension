export type PetSpecies = 'cat';

export interface Pet {
  name: string;
  species: PetSpecies;
  level: number;
  xp: number;
  hunger: number;
  happiness: number;
  energy: number;
}

export type ItemId = 'driedFish' | 'yarnBall' | 'coffeeBed';

export type Inventory = Record<ItemId, number>;

export type QuestId = 'write10' | 'save5' | 'feed1';

export interface DailyQuest {
  id: QuestId;
  title: string;
  target: number;
  progress: number;
  completed: boolean;
}

export type AchievementId = 'firstFeed' | 'level2' | 'firstDailyQuest';

export interface AchievementState {
  unlocked: AchievementId[];
}

export interface PetTimestamps {
  lastDecay: string;
  lastDailyReset: string;
}

export interface PetState {
  pet: Pet;
  inventory: Inventory;
  quests: DailyQuest[];
  achievements: AchievementState;
  timestamps: PetTimestamps;
}

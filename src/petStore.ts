import { createDefaultPetState } from './defaultState';
import type { PetState } from './model';
import { clonePetState } from './stateUtils';

export interface MementoLike {
  get<T>(key: string): T | undefined;
  update(key: string, value: unknown): Thenable<void> | Promise<void>;
}

const STATE_KEY = 'pixelCodePet.state';

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isValidState(value: unknown): value is PetState {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as PetState;
  return (
    Boolean(candidate.pet) &&
    candidate.pet.species === 'cat' &&
    typeof candidate.pet.name === 'string' &&
    isNumber(candidate.pet.level) &&
    isNumber(candidate.pet.xp) &&
    isNumber(candidate.pet.hunger) &&
    isNumber(candidate.pet.happiness) &&
    isNumber(candidate.pet.energy) &&
    Boolean(candidate.inventory) &&
    isNumber(candidate.inventory.driedFish) &&
    isNumber(candidate.inventory.yarnBall) &&
    isNumber(candidate.inventory.coffeeBed) &&
    Array.isArray(candidate.quests) &&
    Boolean(candidate.achievements) &&
    Array.isArray(candidate.achievements.unlocked) &&
    Boolean(candidate.timestamps) &&
    typeof candidate.timestamps.lastDecay === 'string' &&
    typeof candidate.timestamps.lastDailyReset === 'string'
  );
}

export class PetStore {
  private state: PetState;

  constructor(private readonly memento: MementoLike, now = new Date()) {
    const saved = this.memento.get<unknown>(STATE_KEY);
    this.state = isValidState(saved) ? clonePetState(saved) : createDefaultPetState(now);
  }

  getState(): PetState {
    return clonePetState(this.state);
  }

  async setState(state: PetState): Promise<PetState> {
    this.state = clonePetState(state);
    await this.memento.update(STATE_KEY, this.state);
    return this.getState();
  }

  async update(updater: (state: PetState) => PetState): Promise<PetState> {
    return this.setState(updater(this.getState()));
  }
}

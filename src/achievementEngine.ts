import type { AchievementId, PetState } from './model';
import { clonePetState } from './stateUtils';

export interface AchievementContext {
  feedCount?: number;
}

function unlock(state: PetState, achievementId: AchievementId): void {
  if (!state.achievements.unlocked.includes(achievementId)) {
    state.achievements.unlocked.push(achievementId);
  }
}

export function unlockEligibleAchievements(
  state: PetState,
  context: AchievementContext
): PetState {
  const next = clonePetState(state);

  if ((context.feedCount ?? 0) > 0) {
    unlock(next, 'firstFeed');
  }

  if (next.pet.level >= 2) {
    unlock(next, 'level2');
  }

  if (next.quests.some((quest) => quest.completed)) {
    unlock(next, 'firstDailyQuest');
  }

  return next;
}

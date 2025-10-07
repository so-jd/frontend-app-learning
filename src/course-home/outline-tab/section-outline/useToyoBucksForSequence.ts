/**
 * Hook to calculate Toyo Bucks rewards for a sequence (subsection)
 */

import { useMemo } from 'react';
import { useModel } from '../../../generic/model-store';
import useToyoBucksRewards from '../../../courseware/course/sequence/sequence-navigation/useToyoBucksRewards';

/**
 * Calculate total and claimed Toyo Bucks for all units in a sequence
 */
export default function useToyoBucksForSequence(courseId: string, sequenceId: string) {
  const { rewardsMap } = useToyoBucksRewards(courseId);
  const {
    courseBlocks: {
      sequences,
    },
  } = useModel('outline', courseId);

  const { totalReward, claimedReward } = useMemo(() => {
    const sequence = sequences?.[sequenceId];
    if (!sequence || !sequence.unitIds) {
      return { totalReward: 0, claimedReward: 0 };
    }

    let total = 0;
    let claimed = 0;

    sequence.unitIds.forEach((unitId: string) => {
      const reward = rewardsMap[unitId];
      if (reward && reward.rewardAmount > 0) {
        total += reward.rewardAmount;
        if (reward.claimed) {
          claimed += reward.rewardAmount;
        }
      }
    });

    return { totalReward: total, claimedReward: claimed };
  }, [sequences, sequenceId, rewardsMap]);

  return { totalReward, claimedReward };
}

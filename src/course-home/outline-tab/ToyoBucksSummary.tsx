/**
 * Display Toyo Bucks summary for the entire course
 */

import React, { useMemo } from 'react';
import { Badge } from '@openedx/paragon';
import { useModel } from '../../generic/model-store';
import useToyoBucksRewards from '../../courseware/course/sequence/sequence-navigation/useToyoBucksRewards';

interface Props {
  courseId: string;
}

const ToyoBucksSummary: React.FC<Props> = ({ courseId }) => {
  const { rewardsMap } = useToyoBucksRewards(courseId);
  const {
    courseBlocks: {
      courses,
      sequences,
    },
  } = useModel('outline', courseId);

  const { totalReward, claimedReward } = useMemo(() => {
    if (!courses || !sequences) {
      return { totalReward: 0, claimedReward: 0 };
    }

    let total = 0;
    let claimed = 0;

    // Iterate through all sequences to get all units
    Object.values(sequences).forEach((sequence: any) => {
      if (sequence.unitIds) {
        sequence.unitIds.forEach((unitId: string) => {
          const reward = rewardsMap[unitId];
          if (reward && reward.rewardAmount > 0) {
            total += reward.rewardAmount;
            if (reward.claimed) {
              claimed += reward.rewardAmount;
            }
          }
        });
      }
    });

    return { totalReward: total, claimedReward: claimed };
  }, [courses, sequences, rewardsMap]);

  if (totalReward === 0) {
    return null;
  }

  return (
    <div className="mt-2 mb-3">
      <Badge
        variant={claimedReward === totalReward ? 'success' : 'info'}
        className="mr-2"
        style={{ fontSize: '0.9rem' }}
      >
        {claimedReward} out of {totalReward} Toyo Bucks claimed
      </Badge>
    </div>
  );
};

export default ToyoBucksSummary;
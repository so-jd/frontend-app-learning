/**
 * Hook to fetch Toyo Bucks rewards for units
 */

import { useState, useEffect } from 'react';
import { getCourseRewards, getMyClaims } from '@src/data/toyoBucks';

/**
 * Fetch all unit rewards and claims for a course
 * Returns a map of unitKey -> {rewardAmount, claimed}
 */
export function useToyoBucksRewards(courseId) {
  const [rewardsMap, setRewardsMap] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchRewards() {
      if (!courseId) {
        setIsLoading(false);
        return;
      }

      try {
        const [courseRewards, claims] = await Promise.all([
          getCourseRewards(courseId),
          getMyClaims(),
        ]);

        if (isMounted) {
          // Build a map of unit_key -> reward_amount
          const rewardMap = {};

          courseRewards.unit_rewards?.forEach(reward => {
            rewardMap[reward.unit_key] = {
              rewardAmount: parseFloat(reward.reward_amount || 0),
              claimed: false,
            };
          });

          // Mark claimed rewards
          claims.forEach(claim => {
            if (rewardMap[claim.unit_key]) {
              rewardMap[claim.unit_key].claimed = true;
            }
          });

          setRewardsMap(rewardMap);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching Toyo Bucks rewards:', error);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchRewards();

    return () => {
      isMounted = false;
    };
  }, [courseId]);

  return { rewardsMap, isLoading };
}

export default useToyoBucksRewards;

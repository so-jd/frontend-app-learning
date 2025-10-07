/**
 * Hook to fetch and manage Toyo Bucks data for the current course
 */

import { useState, useEffect } from 'react';
import { getToyoBucksAccount, getCourseRewards, getMyClaims } from '../api';
import { calculateClaimedForCourse, calculateProgress, countCompletedUnits } from '../utils';

export function useToyoBucksData(courseId) {
  const [data, setData] = useState({
    balance: '0.00',
    totalPossible: 0,
    totalEarned: 0,
    remainingRewards: 0,
    completedUnits: 0,
    totalUnits: 0,
    progress: 0,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      if (!courseId) {
        setData(prev => ({ ...prev, isLoading: false }));
        return;
      }

      try {
        // Fetch all data in parallel
        const [accountData, rewardsData, claimsData] = await Promise.all([
          getToyoBucksAccount(),
          getCourseRewards(courseId),
          getMyClaims(),
        ]);

        if (isMounted) {
          const totalPossible = parseFloat(rewardsData.total_possible_rewards || 0);
          const totalEarned = calculateClaimedForCourse(claimsData, courseId);
          const remainingRewards = Math.max(0, totalPossible - totalEarned);
          const completedUnits = countCompletedUnits(claimsData, courseId);
          const totalUnits = rewardsData.unit_rewards?.length || 0;
          const progress = calculateProgress(totalEarned, totalPossible);

          setData({
            balance: accountData.balance || '0.00',
            totalPossible,
            totalEarned,
            remainingRewards,
            completedUnits,
            totalUnits,
            progress,
            isLoading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          console.error('Error fetching Toyo Bucks data:', error);
          setData(prev => ({
            ...prev,
            isLoading: false,
            error: error.message || 'Failed to load Toyo Bucks data',
          }));
        }
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [courseId]);

  return data;
}

export default useToyoBucksData;

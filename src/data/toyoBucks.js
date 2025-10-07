/**
 * Toyo Bucks API utilities for frontend-app-learning
 */

import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';

/**
 * Get reward information for a specific unit
 * @param {string} unitKey - The unit usage key
 * @returns {Promise<{reward_amount: number|null, has_claimed: boolean}>}
 */
export async function getUnitReward(unitKey) {
  const url = `${getConfig().LMS_BASE_URL}/api/toyo-bucks/v1/rewards/by_unit/`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url, {
      params: { unit_key: unitKey },
    });
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return {
        reward_amount: null,
        has_claimed: false,
      };
    }
    console.error('Error fetching unit reward:', error);
    return {
      reward_amount: null,
      has_claimed: false,
    };
  }
}

/**
 * Get all unit rewards for a course
 * @param {string} courseKey - The course key
 * @returns {Promise<{total_possible_rewards: number, unit_rewards: Array}>}
 */
export async function getCourseRewards(courseKey) {
  const url = `${getConfig().LMS_BASE_URL}/api/toyo-bucks/v1/rewards/by_course/`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url, {
      params: { course_key: courseKey },
    });
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return {
        total_possible_rewards: 0,
        unit_rewards: [],
      };
    }
    console.error('Error fetching course rewards:', error);
    return {
      total_possible_rewards: 0,
      unit_rewards: [],
    };
  }
}

/**
 * Get current user's claimed rewards
 * @returns {Promise<Array>}
 */
export async function getMyClaims() {
  const url = `${getConfig().LMS_BASE_URL}/api/toyo-bucks/v1/claims/my_claims/`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return [];
    }
    console.error('Error fetching claims:', error);
    return [];
  }
}

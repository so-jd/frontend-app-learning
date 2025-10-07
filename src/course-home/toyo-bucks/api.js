/**
 * Toyo Bucks API Client for Learning MFE
 */

import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';

const BASE_URL = '/api/toyo-bucks/v1';

/**
 * Get the current user's Toyo Bucks account information
 */
export async function getToyoBucksAccount() {
  const url = `${getConfig().LMS_BASE_URL}${BASE_URL}/accounts/my_account/`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return {
        balance: '0.00',
        total_earned: 0,
        total_spent: 0,
      };
    }
    throw error;
  }
}

/**
 * Get rewards for a specific course
 */
export async function getCourseRewards(courseKey) {
  const url = `${getConfig().LMS_BASE_URL}${BASE_URL}/rewards/by_course/?course_key=${encodeURIComponent(courseKey)}`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return {
        course_key: courseKey,
        total_possible_rewards: 0,
        unit_rewards: [],
      };
    }
    throw error;
  }
}

/**
 * Get the current user's claimed rewards
 */
export async function getMyClaims() {
  const url = `${getConfig().LMS_BASE_URL}${BASE_URL}/claims/my_claims/`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return [];
    }
    throw error;
  }
}

/**
 * Get recent transactions
 */
export async function getRecentTransactions(limit = 5) {
  const url = `${getConfig().LMS_BASE_URL}${BASE_URL}/transactions/my_transactions/?limit=${limit}`;

  try {
    const { data } = await getAuthenticatedHttpClient().get(url);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return [];
    }
    throw error;
  }
}

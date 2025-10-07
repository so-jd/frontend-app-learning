/**
 * Toyo Bucks utility functions for Learning MFE
 */

/**
 * Format Toyo Bucks amount for display
 */
export function formatToyoBucks(amount, showSymbol = true) {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  const formatted = numAmount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return showSymbol ? `${formatted} TB` : formatted;
}

/**
 * Calculate total claimed Toyo Bucks for a specific course
 */
export function calculateClaimedForCourse(claims, courseKey) {
  if (!claims || !Array.isArray(claims)) {
    return 0;
  }

  return claims
    .filter(claim => claim.unit_key && claim.unit_key.includes(courseKey))
    .reduce((total, claim) => total + parseFloat(claim.reward_amount || 0), 0);
}

/**
 * Calculate progress percentage
 */
export function calculateProgress(earned, total) {
  if (!total || total === 0) {
    return 0;
  }

  return Math.min(Math.round((earned / total) * 100), 100);
}

/**
 * Count completed units from claims for a course
 */
export function countCompletedUnits(claims, courseKey) {
  if (!claims || !Array.isArray(claims)) {
    return 0;
  }

  return claims.filter(claim => claim.unit_key && claim.unit_key.includes(courseKey)).length;
}

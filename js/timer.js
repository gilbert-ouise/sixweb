/**
 * Countdown-timer formatting utility.
 *
 * Extracted from test.html for testability.
 */

function formatRemainingTime(remainingSeconds) {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { formatRemainingTime };
}

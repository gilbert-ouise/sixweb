/**
 * Warning-level classification and rendering utilities.
 *
 * Extracted from test.html for testability.
 */

function getWarningLevelByScore(score) {
  if (score < 50) return '重度预警';
  if (score >= 50 && score < 60) return '中度预警';
  if (score >= 60 && score < 65) return '轻度预警';
  return '正常';
}

function renderWarningLevelBadge(level) {
  if (level === '重度预警') return '<span class="badge bg-danger">重度预警</span>';
  if (level === '中度预警') return '<span class="badge bg-warning text-dark">中度预警</span>';
  if (level === '轻度预警') return '<span class="badge bg-info text-dark">轻度预警</span>';
  return '<span class="badge bg-success">正常</span>';
}

function getRowBgClass(level) {
  if (level === '重度预警') return 'table-danger';
  if (level === '中度预警') return 'table-warning';
  if (level === '轻度预警') return 'table-info';
  if (level === '正常') return 'table-success';
  return '';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getWarningLevelByScore, renderWarningLevelBadge, getRowBgClass };
}

/**
 * Classroom-monitoring analysis statistics and badge utilities.
 *
 * Extracted from test.html for testability.
 */

function calculateStats(data) {
  return {
    avg: data.reduce((a, b) => a + b, 0) / data.length,
    max: Math.max(...data),
    min: Math.min(...data),
  };
}

function getStatusBadge(value, type) {
  if (type === 'focus') {
    if (value >= 80) return '<span class="badge bg-success">优秀</span>';
    if (value >= 60) return '<span class="badge bg-primary">良好</span>';
    if (value >= 40) return '<span class="badge bg-warning">一般</span>';
    return '<span class="badge bg-danger">需关注</span>';
  } else {
    if (value <= 30) return '<span class="badge bg-success">正常</span>';
    if (value <= 50) return '<span class="badge bg-primary">轻度</span>';
    if (value <= 70) return '<span class="badge bg-warning">中度</span>';
    return '<span class="badge bg-danger">重度</span>';
  }
}

function getDistractionBadge(value) {
  const level = Math.round(value);
  const labels = ['专注', '轻度分心', '中度分心', '重度分心'];
  const colors = ['success', 'primary', 'warning', 'danger'];
  return `<span class="badge bg-${colors[level]}">${labels[level]}</span>`;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateStats, getStatusBadge, getDistractionBadge };
}

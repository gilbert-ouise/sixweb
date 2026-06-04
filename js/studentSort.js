/**
 * Student-list sorting and filtering utilities.
 *
 * Extracted from test.html for testability.
 */

const WARNING_LEVELS = ['正常', '轻度预警', '中度预警', '重度预警'];

function sortByWarningLevel(students, order) {
  return [...students].sort((a, b) => {
    const aIdx = WARNING_LEVELS.indexOf(a.warningLevel || '正常');
    const bIdx = WARNING_LEVELS.indexOf(b.warningLevel || '正常');
    return order === 'asc' ? aIdx - bIdx : bIdx - aIdx;
  });
}

function filterByStudentNo(students, filterNo) {
  if (!filterNo) return students;
  return students.filter(s => s.studentNo.includes(filterNo));
}

function filterByWarningLevel(students, level) {
  if (!level || level === 'all') return students;
  return students.filter(s => s.warningLevel === level);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WARNING_LEVELS, sortByWarningLevel, filterByStudentNo, filterByWarningLevel };
}

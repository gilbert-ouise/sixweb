const {
  WARNING_LEVELS,
  sortByWarningLevel,
  filterByStudentNo,
  filterByWarningLevel,
} = require('../js/studentSort');

const sampleStudents = [
  { studentNo: '2024001', warningLevel: '正常' },
  { studentNo: '2024002', warningLevel: '重度预警' },
  { studentNo: '2024003', warningLevel: '轻度预警' },
  { studentNo: '2024004', warningLevel: '中度预警' },
];

describe('WARNING_LEVELS', () => {
  it('contains exactly four levels in ascending severity', () => {
    expect(WARNING_LEVELS).toEqual(['正常', '轻度预警', '中度预警', '重度预警']);
  });
});

describe('sortByWarningLevel', () => {
  it('sorts ascending: 正常 < 轻度预警 < 中度预警 < 重度预警', () => {
    const sorted = sortByWarningLevel(sampleStudents, 'asc');
    expect(sorted.map(s => s.warningLevel)).toEqual([
      '正常', '轻度预警', '中度预警', '重度预警',
    ]);
  });

  it('sorts descending', () => {
    const sorted = sortByWarningLevel(sampleStudents, 'desc');
    expect(sorted.map(s => s.warningLevel)).toEqual([
      '重度预警', '中度预警', '轻度预警', '正常',
    ]);
  });

  it('does not mutate the original array', () => {
    const original = [...sampleStudents];
    sortByWarningLevel(sampleStudents, 'asc');
    expect(sampleStudents).toEqual(original);
  });

  it('treats missing warningLevel as 正常', () => {
    const students = [
      { studentNo: '001' },
      { studentNo: '002', warningLevel: '重度预警' },
    ];
    const sorted = sortByWarningLevel(students, 'asc');
    expect(sorted[0].studentNo).toBe('001');
    expect(sorted[1].studentNo).toBe('002');
  });
});

describe('filterByStudentNo', () => {
  it('returns all students when filterNo is empty', () => {
    expect(filterByStudentNo(sampleStudents, '')).toEqual(sampleStudents);
  });

  it('filters by partial student number match', () => {
    const result = filterByStudentNo(sampleStudents, '001');
    expect(result).toHaveLength(1);
    expect(result[0].studentNo).toBe('2024001');
  });

  it('returns multiple matches', () => {
    const result = filterByStudentNo(sampleStudents, '2024');
    expect(result).toHaveLength(4);
  });

  it('returns empty array when no match', () => {
    const result = filterByStudentNo(sampleStudents, '9999');
    expect(result).toHaveLength(0);
  });
});

describe('filterByWarningLevel', () => {
  it('returns all students when level is "all"', () => {
    expect(filterByWarningLevel(sampleStudents, 'all')).toEqual(sampleStudents);
  });

  it('returns all students when level is empty', () => {
    expect(filterByWarningLevel(sampleStudents, '')).toEqual(sampleStudents);
  });

  it('filters by 正常', () => {
    const result = filterByWarningLevel(sampleStudents, '正常');
    expect(result).toHaveLength(1);
    expect(result[0].warningLevel).toBe('正常');
  });

  it('filters by 重度预警', () => {
    const result = filterByWarningLevel(sampleStudents, '重度预警');
    expect(result).toHaveLength(1);
    expect(result[0].warningLevel).toBe('重度预警');
  });

  it('returns empty array for a level not present', () => {
    const students = [{ studentNo: '001', warningLevel: '正常' }];
    expect(filterByWarningLevel(students, '重度预警')).toHaveLength(0);
  });
});

const {
  getWarningLevelByScore,
  renderWarningLevelBadge,
  getRowBgClass,
} = require('../js/warningLevel');

describe('getWarningLevelByScore', () => {
  it('returns 重度预警 for scores below 50', () => {
    expect(getWarningLevelByScore(0)).toBe('重度预警');
    expect(getWarningLevelByScore(30)).toBe('重度预警');
    expect(getWarningLevelByScore(49)).toBe('重度预警');
    expect(getWarningLevelByScore(49.9)).toBe('重度预警');
  });

  it('returns 中度预警 for scores in [50, 60)', () => {
    expect(getWarningLevelByScore(50)).toBe('中度预警');
    expect(getWarningLevelByScore(55)).toBe('中度预警');
    expect(getWarningLevelByScore(59)).toBe('中度预警');
    expect(getWarningLevelByScore(59.9)).toBe('中度预警');
  });

  it('returns 轻度预警 for scores in [60, 65)', () => {
    expect(getWarningLevelByScore(60)).toBe('轻度预警');
    expect(getWarningLevelByScore(62)).toBe('轻度预警');
    expect(getWarningLevelByScore(64)).toBe('轻度预警');
    expect(getWarningLevelByScore(64.9)).toBe('轻度预警');
  });

  it('returns 正常 for scores >= 65', () => {
    expect(getWarningLevelByScore(65)).toBe('正常');
    expect(getWarningLevelByScore(80)).toBe('正常');
    expect(getWarningLevelByScore(100)).toBe('正常');
  });

  it('handles negative scores as 重度预警', () => {
    expect(getWarningLevelByScore(-10)).toBe('重度预警');
  });
});

describe('renderWarningLevelBadge', () => {
  it('renders danger badge for 重度预警', () => {
    const badge = renderWarningLevelBadge('重度预警');
    expect(badge).toContain('bg-danger');
    expect(badge).toContain('重度预警');
  });

  it('renders warning badge for 中度预警', () => {
    const badge = renderWarningLevelBadge('中度预警');
    expect(badge).toContain('bg-warning');
    expect(badge).toContain('中度预警');
  });

  it('renders info badge for 轻度预警', () => {
    const badge = renderWarningLevelBadge('轻度预警');
    expect(badge).toContain('bg-info');
    expect(badge).toContain('轻度预警');
  });

  it('renders success badge for 正常', () => {
    const badge = renderWarningLevelBadge('正常');
    expect(badge).toContain('bg-success');
    expect(badge).toContain('正常');
  });

  it('defaults to 正常 badge for unknown levels', () => {
    const badge = renderWarningLevelBadge('unknown');
    expect(badge).toContain('bg-success');
    expect(badge).toContain('正常');
  });
});

describe('getRowBgClass', () => {
  it('returns table-danger for 重度预警', () => {
    expect(getRowBgClass('重度预警')).toBe('table-danger');
  });

  it('returns table-warning for 中度预警', () => {
    expect(getRowBgClass('中度预警')).toBe('table-warning');
  });

  it('returns table-info for 轻度预警', () => {
    expect(getRowBgClass('轻度预警')).toBe('table-info');
  });

  it('returns table-success for 正常', () => {
    expect(getRowBgClass('正常')).toBe('table-success');
  });

  it('returns empty string for unknown levels', () => {
    expect(getRowBgClass('foo')).toBe('');
    expect(getRowBgClass(undefined)).toBe('');
  });
});

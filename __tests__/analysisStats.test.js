const {
  calculateStats,
  getStatusBadge,
  getDistractionBadge,
} = require('../js/analysisStats');

describe('calculateStats', () => {
  it('computes avg, max, min for a simple dataset', () => {
    const stats = calculateStats([10, 20, 30]);
    expect(stats.avg).toBe(20);
    expect(stats.max).toBe(30);
    expect(stats.min).toBe(10);
  });

  it('handles a single-element array', () => {
    const stats = calculateStats([42]);
    expect(stats.avg).toBe(42);
    expect(stats.max).toBe(42);
    expect(stats.min).toBe(42);
  });

  it('handles identical values', () => {
    const stats = calculateStats([5, 5, 5, 5]);
    expect(stats.avg).toBe(5);
    expect(stats.max).toBe(5);
    expect(stats.min).toBe(5);
  });

  it('handles decimal values', () => {
    const stats = calculateStats([1.5, 2.5, 3.5]);
    expect(stats.avg).toBeCloseTo(2.5);
    expect(stats.max).toBe(3.5);
    expect(stats.min).toBe(1.5);
  });
});

describe('getStatusBadge – focus type', () => {
  it('returns 优秀 for focus >= 80', () => {
    expect(getStatusBadge(80, 'focus')).toContain('优秀');
    expect(getStatusBadge(80, 'focus')).toContain('bg-success');
    expect(getStatusBadge(100, 'focus')).toContain('优秀');
  });

  it('returns 良好 for focus in [60, 80)', () => {
    expect(getStatusBadge(60, 'focus')).toContain('良好');
    expect(getStatusBadge(60, 'focus')).toContain('bg-primary');
    expect(getStatusBadge(79, 'focus')).toContain('良好');
  });

  it('returns 一般 for focus in [40, 60)', () => {
    expect(getStatusBadge(40, 'focus')).toContain('一般');
    expect(getStatusBadge(40, 'focus')).toContain('bg-warning');
    expect(getStatusBadge(59, 'focus')).toContain('一般');
  });

  it('returns 需关注 for focus < 40', () => {
    expect(getStatusBadge(0, 'focus')).toContain('需关注');
    expect(getStatusBadge(0, 'focus')).toContain('bg-danger');
    expect(getStatusBadge(39, 'focus')).toContain('需关注');
  });
});

describe('getStatusBadge – fatigue type', () => {
  it('returns 正常 for fatigue <= 30', () => {
    expect(getStatusBadge(0, 'fatigue')).toContain('正常');
    expect(getStatusBadge(30, 'fatigue')).toContain('正常');
    expect(getStatusBadge(30, 'fatigue')).toContain('bg-success');
  });

  it('returns 轻度 for fatigue in (30, 50]', () => {
    expect(getStatusBadge(31, 'fatigue')).toContain('轻度');
    expect(getStatusBadge(50, 'fatigue')).toContain('轻度');
    expect(getStatusBadge(50, 'fatigue')).toContain('bg-primary');
  });

  it('returns 中度 for fatigue in (50, 70]', () => {
    expect(getStatusBadge(51, 'fatigue')).toContain('中度');
    expect(getStatusBadge(70, 'fatigue')).toContain('中度');
    expect(getStatusBadge(70, 'fatigue')).toContain('bg-warning');
  });

  it('returns 重度 for fatigue > 70', () => {
    expect(getStatusBadge(71, 'fatigue')).toContain('重度');
    expect(getStatusBadge(100, 'fatigue')).toContain('重度');
    expect(getStatusBadge(100, 'fatigue')).toContain('bg-danger');
  });
});

describe('getDistractionBadge', () => {
  it('returns 专注 for level 0', () => {
    const badge = getDistractionBadge(0);
    expect(badge).toContain('专注');
    expect(badge).toContain('bg-success');
  });

  it('returns 轻度分心 for level ~1', () => {
    const badge = getDistractionBadge(1);
    expect(badge).toContain('轻度分心');
    expect(badge).toContain('bg-primary');
  });

  it('returns 中度分心 for level ~2', () => {
    const badge = getDistractionBadge(2);
    expect(badge).toContain('中度分心');
    expect(badge).toContain('bg-warning');
  });

  it('returns 重度分心 for level ~3', () => {
    const badge = getDistractionBadge(3);
    expect(badge).toContain('重度分心');
    expect(badge).toContain('bg-danger');
  });

  it('rounds fractional values correctly', () => {
    expect(getDistractionBadge(0.4)).toContain('专注');
    expect(getDistractionBadge(0.6)).toContain('轻度分心');
    expect(getDistractionBadge(1.5)).toContain('中度分心');
    expect(getDistractionBadge(2.5)).toContain('重度分心');
  });
});

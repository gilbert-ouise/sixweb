const { formatRemainingTime } = require('../js/timer');

describe('formatRemainingTime', () => {
  it('formats 180 seconds as 03:00', () => {
    expect(formatRemainingTime(180)).toBe('03:00');
  });

  it('formats 0 seconds as 00:00', () => {
    expect(formatRemainingTime(0)).toBe('00:00');
  });

  it('formats 59 seconds as 00:59', () => {
    expect(formatRemainingTime(59)).toBe('00:59');
  });

  it('formats 61 seconds as 01:01', () => {
    expect(formatRemainingTime(61)).toBe('01:01');
  });

  it('formats 600 seconds as 10:00', () => {
    expect(formatRemainingTime(600)).toBe('10:00');
  });

  it('pads single-digit minutes and seconds', () => {
    expect(formatRemainingTime(65)).toBe('01:05');
    expect(formatRemainingTime(5)).toBe('00:05');
  });
});

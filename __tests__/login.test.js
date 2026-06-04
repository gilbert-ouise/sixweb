const { validateLoginInput, createParticleStyle } = require('../js/login');

describe('validateLoginInput', () => {
  it('returns true when both username and password are provided', () => {
    expect(validateLoginInput('admin', '123456')).toBe(true);
  });

  it('returns false when username is empty', () => {
    expect(validateLoginInput('', 'pass')).toBe(false);
  });

  it('returns false when password is empty', () => {
    expect(validateLoginInput('user', '')).toBe(false);
  });

  it('returns false when both are empty', () => {
    expect(validateLoginInput('', '')).toBe(false);
  });

  it('returns false for null/undefined inputs', () => {
    expect(validateLoginInput(null, 'pass')).toBe(false);
    expect(validateLoginInput('user', null)).toBe(false);
    expect(validateLoginInput(undefined, undefined)).toBe(false);
  });
});

describe('createParticleStyle', () => {
  it('returns an object with width, height, left, top, animationDelay', () => {
    const style = createParticleStyle();
    expect(style).toHaveProperty('width');
    expect(style).toHaveProperty('height');
    expect(style).toHaveProperty('left');
    expect(style).toHaveProperty('top');
    expect(style).toHaveProperty('animationDelay');
  });

  it('width and height use px units', () => {
    const style = createParticleStyle();
    expect(style.width).toMatch(/^\d+(\.\d+)?px$/);
    expect(style.height).toMatch(/^\d+(\.\d+)?px$/);
  });

  it('left and top use % units', () => {
    const style = createParticleStyle();
    expect(style.left).toMatch(/^\d+(\.\d+)?%$/);
    expect(style.top).toMatch(/^\d+(\.\d+)?%$/);
  });

  it('animationDelay uses s units', () => {
    const style = createParticleStyle();
    expect(style.animationDelay).toMatch(/^\d+(\.\d+)?s$/);
  });

  it('particle size is between 2 and 7 px', () => {
    for (let i = 0; i < 50; i++) {
      const style = createParticleStyle();
      const size = parseFloat(style.width);
      expect(size).toBeGreaterThanOrEqual(2);
      expect(size).toBeLessThanOrEqual(7);
    }
  });
});

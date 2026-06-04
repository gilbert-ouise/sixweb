/**
 * Login-page utilities.
 *
 * Extracted from login.html for testability.
 */

function validateLoginInput(username, password) {
  return Boolean(username && password);
}

function createParticleStyle() {
  const size = Math.random() * 5 + 2;
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 15}s`,
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { validateLoginInput, createParticleStyle };
}

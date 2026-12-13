// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom lacks several browser APIs the app relies on. These are plain classes/functions on purpose:
// Create React App sets `resetMocks: true`, which wipes the implementation of any jest.fn() before each test.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

window.IntersectionObserver = NoopObserver;
window.ResizeObserver = NoopObserver;

window.matchMedia = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener() {}, // deprecated, but framer-motion still calls it
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {
    return false;
  },
});

window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
// No canvas implementation in jsdom: ParticleField bails out when getContext returns null.
HTMLCanvasElement.prototype.getContext = () => null;

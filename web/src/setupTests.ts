import '@testing-library/jest-dom/vitest'
import './i18n'

Object.defineProperty(document, 'fonts', { value: new EventTarget() })

// jsdom doesn't implement window.matchMedia or ResizeObserver — mock both for Mantine.
window.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// jsdom doesn't implement window.matchMedia — mock it so Mantine doesn't throw.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

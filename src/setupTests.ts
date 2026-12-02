import '@testing-library/jest-dom/vitest';

// jsdom does not implement IntersectionObserver or window.scrollY
// (a class, since newer Vitest versions can't `new` an arrow-function mock)
const mockIntersectionObserver = vi.fn(
    class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
    },
);
vi.stubGlobal('IntersectionObserver', mockIntersectionObserver);

// Browser-only stubs; skipped in `@vitest-environment node` tests (e.g. the build-time render).
if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });

    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: vi.fn((query: string) => ({
            matches: false,
            media: query,
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })),
    });
}

import { act, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { useScrollReveal } from './useScrollReveal';

const Probe = () => <div ref={useScrollReveal<HTMLDivElement>()} data-reveal="" data-testid="probe" />;

const originalMatchMedia = window.matchMedia;
const mockReducedMotion = () => {
    window.matchMedia = ((query: string) =>
        ({ matches: query.includes('reduce'), media: query }) as unknown as MediaQueryList) as typeof window.matchMedia;
};

const originalRect = Element.prototype.getBoundingClientRect;
/** Puts every element `top` px from the top of the viewport (jsdom's viewport is 768px tall). */
const mockTop = (top: number) => {
    Element.prototype.getBoundingClientRect = () => ({ top, bottom: top + 100 }) as DOMRect;
};

/** Captures the IntersectionObserver callback the hook registers. */
const captureObserver = () => {
    const observer = { callback: null as IntersectionObserverCallback | null, observe: vi.fn(), disconnect: vi.fn() };
    (global.IntersectionObserver as ReturnType<typeof vi.fn>).mockImplementation(
        class {
            constructor(cb: IntersectionObserverCallback) {
                observer.callback = cb;
            }
            observe = observer.observe;
            unobserve = vi.fn();
            disconnect = observer.disconnect;
        },
    );
    return observer;
};

const intersect = (observer: ReturnType<typeof captureObserver>, isIntersecting: boolean) =>
    act(() =>
        observer.callback!([{ isIntersecting } as IntersectionObserverEntry], {} as unknown as IntersectionObserver),
    );

describe('useScrollReveal', () => {
    afterEach(() => {
        window.matchMedia = originalMatchMedia;
        Element.prototype.getBoundingClientRect = originalRect;
    });

    it('renders shown on the server, so prerendered content is visible before any JavaScript runs', () => {
        expect(renderToString(<Probe />)).toContain('data-reveal=""');
    });

    it('leaves content that is already on screen alone', () => {
        mockTop(200);
        const observer = captureObserver();
        const { getByTestId } = render(<Probe />);
        expect(getByTestId('probe').dataset.reveal).toBe('');
        expect(observer.observe).not.toHaveBeenCalled();
    });

    it('leaves content above the viewport alone', () => {
        mockTop(-500);
        render(<Probe />);
        expect(document.querySelector('[data-testid="probe"]')!.getAttribute('data-reveal')).toBe('');
    });

    it('hides content below the fold, then animates it in when it scrolls into view', () => {
        mockTop(2000);
        const observer = captureObserver();
        const { getByTestId } = render(<Probe />);
        const el = getByTestId('probe');
        expect(el.dataset.reveal).toBe('hidden');
        expect(observer.observe).toHaveBeenCalledWith(el);

        intersect(observer, false);
        expect(el.dataset.reveal).toBe('hidden');

        intersect(observer, true);
        expect(el.dataset.reveal).toBe('in');
        expect(observer.disconnect).toHaveBeenCalled();
    });

    it('never hides content for reduced-motion users', () => {
        mockReducedMotion();
        mockTop(2000);
        const observer = captureObserver();
        const { getByTestId } = render(<Probe />);
        expect(getByTestId('probe').dataset.reveal).toBe('');
        expect(observer.observe).not.toHaveBeenCalled();
    });

    it('shows content when IntersectionObserver is unavailable', () => {
        mockTop(2000);
        const original = globalThis.IntersectionObserver;
        Reflect.deleteProperty(globalThis, 'IntersectionObserver');
        try {
            const { getByTestId } = render(<Probe />);
            expect(getByTestId('probe').dataset.reveal).toBe('');
        } finally {
            globalThis.IntersectionObserver = original;
        }
    });

    it('does not leave content hidden after it unmounts', () => {
        mockTop(2000);
        const observer = captureObserver();
        const { getByTestId, unmount } = render(<Probe />);
        const el = getByTestId('probe');
        unmount();
        expect(el.dataset.reveal).toBe('');
        expect(observer.disconnect).toHaveBeenCalled();
    });
});

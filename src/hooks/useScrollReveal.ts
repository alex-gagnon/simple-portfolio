import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const noSubscription = () => () => {};
/** The prerendered page can't know the visitor's motion setting, so it renders the animated (hidden) state. */
const serverPrefersReducedMotion = () => false;

/**
 * Reveals an element once any part of it scrolls into view.
 * Uses threshold 0 (not a ratio of the element's own height) so tall panels
 * don't sit blank while already on screen. Reduced-motion users see content
 * immediately (when hydrating a prerendered page: right after hydration, so
 * the first render matches the prerendered markup).
 */
export function useScrollReveal(threshold = 0) {
    const ref = useRef<HTMLElement>(null);
    const [intersected, setIntersected] = useState(false);
    const reducedMotion = useSyncExternalStore(noSubscription, prefersReducedMotion, serverPrefersReducedMotion);
    const visible = intersected || reducedMotion;

    useEffect(() => {
        const el = ref.current;
        if (!el || visible) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIntersected(true);
                    observer.unobserve(el);
                }
            },
            { threshold, rootMargin: '0px 0px -10% 0px' },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, visible]);

    return { ref, visible };
}

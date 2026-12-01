import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveals an element once any part of it scrolls into view.
 * Uses threshold 0 (not a ratio of the element's own height) so tall panels
 * don't sit blank while already on screen. Reduced-motion users see content
 * immediately.
 */
export function useScrollReveal(threshold = 0) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(prefersReducedMotion);

    useEffect(() => {
        const el = ref.current;
        if (!el || visible) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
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

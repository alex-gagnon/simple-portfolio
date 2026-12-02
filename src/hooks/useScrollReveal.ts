import { useLayoutEffect, useRef } from 'react';

/**
 * States written to the element's `data-reveal` attribute (CSS in RevealSection keys off it):
 * - `""` (as rendered, on the server and in the browser): shown, no animation
 * - `hidden`: waiting below the fold to animate in
 * - `in`: animating in (or done)
 */
export type RevealState = '' | 'hidden' | 'in';

const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Fades an element in when it scrolls into view, without ever hiding content that is already on screen.
 *
 * The prerendered HTML shows everything, so the page reads fine before (or without) JavaScript. Once the
 * element is hydrated or mounted, and before the browser paints, it is hidden only if it sits entirely
 * below the viewport, motion is allowed and IntersectionObserver exists; it then animates in when it
 * scrolls into view. Anything on screen or above it stays as it is.
 *
 * The state lives in a DOM attribute rather than React state: the rendered markup never changes
 * (so the server and browser trees match) and hiding costs no re-render during hydration.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>() {
    const ref = useRef<T>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return;

        el.dataset.reveal = 'hidden' satisfies RevealState;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                el.dataset.reveal = 'in' satisfies RevealState;
                observer.disconnect();
            },
            { threshold: 0, rootMargin: '0px 0px -10% 0px' },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            // Never leave content hidden once nothing is watching for it.
            if (el.dataset.reveal === 'hidden') el.dataset.reveal = '' satisfies RevealState;
        };
    }, []);

    return ref;
}

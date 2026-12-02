import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { HOME_SECTION_IDS } from '../constants/nav';

const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How long to wait for a link target that belongs to a page still loading. */
const TARGET_WAIT_MS = 2000;

/** `/projects` -> `projects` when that's one of the home page's sections. */
export const sectionFromPath = (pathname: string): string | null => {
    const slug = pathname.replace(/^\/+|\/+$/g, '');
    return (HOME_SECTION_IDS as readonly string[]).includes(slug) ? slug : null;
};

/**
 * Handles scrolling for client-side navigation:
 * - `/about`, `/projects`, `/experience` scroll to that section of the home page
 * - `#hash` links scroll to the element with that id
 * - any other navigation starts the new page at the top
 * Old `/#projects`-style links are redirected to the clean `/projects` path.
 */
export function useRouteScroll() {
    const { pathname, hash, key } = useLocation();
    const navigate = useNavigate();
    const firstRender = useRef(true);

    useEffect(() => {
        const hashId = decodeURIComponent(hash.slice(1));
        if (pathname === '/' && hashId && sectionFromPath(hashId)) {
            navigate(`/${hashId}`, { replace: true });
            return;
        }

        const isFirst = firstRender.current;
        firstRender.current = false;
        const behavior: ScrollBehavior = isFirst || prefersReducedMotion() ? 'auto' : 'smooth';
        const targetId = sectionFromPath(pathname) ?? (hashId || null);

        // Pages that load on demand may not have rendered the target yet, so keep looking for a moment.
        const giveUpAt = performance.now() + TARGET_WAIT_MS;
        let frame = 0;
        const tryScroll = () => {
            const target = targetId ? document.getElementById(targetId) : null;
            if (target) {
                target.scrollIntoView({ behavior });
            } else if (targetId && performance.now() < giveUpAt) {
                frame = requestAnimationFrame(tryScroll);
            } else if (!isFirst) {
                // New page: start at the top. On a fresh load, leave the browser's own scroll restoration alone.
                window.scrollTo({ top: 0, behavior: 'auto' });
            }
        };
        frame = requestAnimationFrame(tryScroll);
        return () => cancelAnimationFrame(frame);
        // `key` changes on every navigation, so clicking "Projects" while already on /projects scrolls again.
        // oxlint-disable-next-line react/exhaustive-deps, react/exhaustive-effect-dependencies
    }, [pathname, hash, key, navigate]);
}

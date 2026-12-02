import React, { Suspense, useEffect, useId, useLayoutEffect, useState } from 'react';

/**
 * Hydrating a prerendered page in pieces.
 *
 * `hydrateRoot` hydrates everything outside a Suspense boundary in one blocking task. Content inside a
 * boundary is left as the server HTML (still visible) and hydrated afterwards at low priority, in small
 * slices that yield to the browser. Wrapping below-the-fold sections in a HydrationIsland therefore keeps
 * the first task short; a click inside an island that isn't hydrated yet hydrates it first, then is replayed.
 *
 * The registry below tracks islands still waiting, so `<html data-app-ready>` (src/index.tsx) is only set
 * once the whole page is interactive, and non-critical work can wait until then (`useAfterHydration`).
 */
const waiting = new Set<string>();
const callbacks = new Set<() => void>();
let shellHydrated = false;
let hydrated = false;

const check = () => {
    if (hydrated || !shellHydrated || waiting.size > 0) return;
    hydrated = true;
    for (const cb of callbacks) cb();
    callbacks.clear();
};

/** Called once the part of the page outside any island has hydrated (or rendered). */
export const markShellHydrated = () => {
    shellHydrated = true;
    check();
};

/** Runs `cb` once the shell and every island have hydrated (or right away if they have). Returns an unsubscribe. */
export const whenHydrated = (cb: () => void) => {
    if (hydrated) {
        cb();
        return () => {};
    }
    callbacks.add(cb);
    return () => {
        callbacks.delete(cb);
    };
};

/** For tests: forget the state of a previous render. */
export const resetHydrationState = () => {
    waiting.clear();
    callbacks.clear();
    shellHydrated = false;
    hydrated = false;
};

const IslandHydrated = ({ id }: { id: string }) => {
    useEffect(() => {
        waiting.delete(id);
        check();
    }, [id]);
    return null;
};

/**
 * A part of the page that hydrates on its own, after the shell. Renders no element of its own
 * (server and browser markup match); `fallback` only shows when its content suspends on the client.
 */
export const HydrationIsland = ({
    children,
    fallback = null,
}: {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}) => {
    const id = useId();
    // Registers in the shell's commit, before the shell is marked hydrated; the marker inside the boundary
    // unregisters once the island's own content has committed.
    useLayoutEffect(() => {
        if (!hydrated) waiting.add(id);
        return () => {
            waiting.delete(id);
        };
    }, [id]);
    return (
        <Suspense fallback={fallback}>
            {children}
            <IslandHydrated id={id} />
        </Suspense>
    );
};

const whenIdle = (cb: () => void) => {
    if (typeof window.requestIdleCallback === 'function') {
        const handle = window.requestIdleCallback(cb, { timeout: 2000 });
        return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(cb, 200);
    return () => window.clearTimeout(handle);
};

/**
 * `false` on the server and during hydration; `true` once the page has hydrated and the browser is idle.
 * For decoration that isn't in the prerendered HTML and doesn't need to be there for the first paint.
 */
export const useAfterHydration = () => {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        let cancelIdle = () => {};
        const unsubscribe = whenHydrated(() => {
            cancelIdle = whenIdle(() => setReady(true));
        });
        return () => {
            unsubscribe();
            cancelIdle();
        };
    }, []);
    return ready;
};

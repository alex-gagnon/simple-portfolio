import React, { createContext, useCallback, useContext, useSyncExternalStore } from 'react';

interface MotionContextValue {
    hoverEnabled: boolean;
    toggleHover: () => void;
}

const MotionContext = createContext<MotionContextValue>({
    hoverEnabled: true,
    toggleHover: () => {},
});

export const useMotion = () => useContext(MotionContext);

const STORAGE_KEY = 'portfolio-hover-enabled';

/** The saved choice lives in localStorage; listeners re-render the provider when it changes. */
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
/** Used when localStorage is unavailable (e.g. blocked), so the toggle still works for this visit. */
let inMemory = true;
/**
 * The last value read from localStorage. React reads the snapshot several times per render and the first
 * localStorage access can be slow, so it is read once and then only when it may have changed
 * (a toggle here, or a `storage` event from another tab).
 */
let cached: boolean | undefined;
const readStoredHoverEnabled = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === null ? inMemory : stored === 'true';
    } catch {
        return inMemory;
    }
};
const readHoverEnabled = () => (cached ??= readStoredHoverEnabled());
if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
        if (event.key !== STORAGE_KEY && event.key !== null) return;
        cached = undefined;
        listeners.forEach((listener) => listener());
    });
}
// The prerendered page can't know the visitor's choice, so it renders the default (on); when hydrating,
// React starts from this value and then switches to the saved one, without a hydration mismatch.
const serverHoverEnabled = () => true;

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const hoverEnabled = useSyncExternalStore(subscribe, readHoverEnabled, serverHoverEnabled);

    const toggleHover = useCallback(() => {
        inMemory = !readHoverEnabled();
        try {
            localStorage.setItem(STORAGE_KEY, String(inMemory));
        } catch {}
        cached = inMemory;
        listeners.forEach((listener) => listener());
    }, []);

    return <MotionContext.Provider value={{ hoverEnabled, toggleHover }}>{children}</MotionContext.Provider>;
};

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
const readHoverEnabled = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === null ? inMemory : stored === 'true';
    } catch {
        return inMemory;
    }
};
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
        listeners.forEach((listener) => listener());
    }, []);

    return <MotionContext.Provider value={{ hoverEnabled, toggleHover }}>{children}</MotionContext.Provider>;
};

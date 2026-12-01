import { useEffect } from 'react';

/** Sets the browser tab title while the calling page is mounted, restoring the previous one after. */
export function useDocumentTitle(title: string) {
    useEffect(() => {
        const previous = document.title;
        document.title = title;
        return () => {
            document.title = previous;
        };
    }, [title]);
}

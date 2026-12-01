import { renderHook } from '@testing-library/react';
import { useDocumentTitle } from './useDocumentTitle';

describe('useDocumentTitle', () => {
    it('sets the title while mounted and restores it on unmount', () => {
        document.title = 'Original';
        const { unmount } = renderHook(() => useDocumentTitle('Page title'));
        expect(document.title).toBe('Page title');
        unmount();
        expect(document.title).toBe('Original');
    });
});

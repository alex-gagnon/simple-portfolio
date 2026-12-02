import { act, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import {
    HydrationIsland,
    markShellHydrated,
    resetHydrationState,
    useAfterHydration,
    whenHydrated,
} from './HydrationIsland';

/** Stands in for src/index.tsx's AppReady: marks the shell once it has committed. */
const Shell = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => markShellHydrated(), []);
    return children;
};

const Page = () => (
    <Shell>
        <h1>Shell</h1>
        <HydrationIsland>
            <p>Island one</p>
        </HydrationIsland>
        <HydrationIsland>
            <p>Island two</p>
        </HydrationIsland>
    </Shell>
);

const AfterHydration = () => <span>{useAfterHydration() ? 'ready' : 'waiting'}</span>;

describe('HydrationIsland', () => {
    beforeEach(() => resetHydrationState());

    it('renders no wrapper element, so server and browser markup match', () => {
        const html = renderToString(
            <HydrationIsland>
                <p>Content</p>
            </HydrationIsland>,
        );
        expect(html).toBe('<!--$--><p>Content</p><!--/$-->');
    });

    it('reports the page hydrated only after the shell and every island have hydrated', async () => {
        const container = document.createElement('div');
        container.innerHTML = renderToString(<Page />);
        document.body.appendChild(container);
        const firstParagraph = container.querySelector('p');
        const onHydrated = vi.fn();
        whenHydrated(onHydrated);

        await act(async () => {
            hydrateRoot(container, <Page />);
        });
        await vi.waitFor(() => expect(onHydrated).toHaveBeenCalledTimes(1));

        // Hydrated in place: the server's nodes are kept.
        expect(container.querySelector('p')).toBe(firstParagraph);
        expect(container.textContent).toBe('ShellIsland oneIsland two');
        container.remove();
    });

    it('runs callbacks right away once hydrated, and on a client render', () => {
        render(<Page />);
        expect(screen.getByText('Island two')).toBeInTheDocument();
        const late = vi.fn();
        whenHydrated(late);
        expect(late).toHaveBeenCalledTimes(1);
    });

    it('does not report hydrated while the shell is still pending', () => {
        const onHydrated = vi.fn();
        whenHydrated(onHydrated);
        render(
            <HydrationIsland>
                <p>Only an island</p>
            </HydrationIsland>,
        );
        expect(onHydrated).not.toHaveBeenCalled();
        act(() => markShellHydrated());
        expect(onHydrated).toHaveBeenCalledTimes(1);
    });

    it('useAfterHydration turns true after hydration once the browser is idle', async () => {
        render(
            <Shell>
                <AfterHydration />
            </Shell>,
        );
        expect(screen.getByText(/waiting|ready/)).toBeInTheDocument();
        await screen.findByText('ready');
    });

    it('useAfterHydration renders false on the server', () => {
        expect(renderToString(<AfterHydration />)).toBe('<span>waiting</span>');
    });
});

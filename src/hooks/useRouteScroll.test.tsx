import React, { useEffect } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { sectionFromPath, useRouteScroll } from './useRouteScroll';

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r(null)));

let currentPath = '';
const Probe = () => {
    useRouteScroll();
    const { pathname } = useLocation();
    useEffect(() => {
        currentPath = pathname;
    }, [pathname]);
    return (
        <>
            <section id="about" />
            <section id="projects" />
        </>
    );
};

const renderAt = (url: string) =>
    render(
        <MemoryRouter initialEntries={[url]}>
            <Routes>
                <Route path="*" element={<Probe />} />
            </Routes>
        </MemoryRouter>,
    );

describe('sectionFromPath', () => {
    it('maps home-section paths to their ids and ignores other paths', () => {
        expect(sectionFromPath('/projects')).toBe('projects');
        expect(sectionFromPath('/experience/')).toBe('experience');
        expect(sectionFromPath('/web-design')).toBeNull();
        expect(sectionFromPath('/')).toBeNull();
    });
});

describe('useRouteScroll', () => {
    beforeEach(() => {
        Element.prototype.scrollIntoView = vi.fn();
    });

    it('scrolls to the section named by the path', async () => {
        renderAt('/projects');
        await nextFrame();
        expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
        expect(vi.mocked(Element.prototype.scrollIntoView).mock.contexts[0]).toHaveProperty('id', 'projects');
    });

    it('redirects old /#section links to the clean path', async () => {
        renderAt('/#about');
        await nextFrame();
        expect(currentPath).toBe('/about');
    });
});

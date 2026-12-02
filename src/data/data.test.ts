import * as experience from './experience';
import * as highlights from './highlights';
import * as projects from './projects';
import * as skills from './skills';
import * as webDesign from './webDesign';

const MODULES = { experience, highlights, projects, skills, webDesign };

/** Every string in a value, however deeply nested, with the path it was found at. */
const strings = (value: unknown, path: string): { path: string; text: string }[] => {
    if (typeof value === 'string') return [{ path, text: value }];
    if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}[${i}]`));
    if (value && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, item]) => strings(item, `${path}.${key}`));
    }
    return [];
};

// FEATURED_PROJECTS lists objects that are also exported on their own, so count each string once.
const ALL = [
    ...new Map(
        Object.entries(MODULES)
            .flatMap(([name, mod]) => strings(mod, name))
            .map((s) => [s.text, s]),
    ).values(),
];

const count = (re: RegExp) => ALL.filter(({ text }) => re.test(text)).length;

describe('site copy in src/data', () => {
    it('is found by the scan', () => {
        expect(ALL.length).toBeGreaterThan(100);
    });

    it('has no em dashes', () => {
        expect(ALL.filter(({ text }) => text.includes('—'))).toEqual([]);
    });

    it('states each headline figure in at most two places', () => {
        expect(count(/~?45\b.*~?15/)).toBeLessThanOrEqual(2);
        expect(count(/30\+/)).toBeLessThanOrEqual(2);
    });

    it('names no internal tool except the QE Marketplace', () => {
        expect(ALL.filter(({ text }) => /jira|confluence|testrail|xray|zephyr/i.test(text))).toEqual([]);
    });
});

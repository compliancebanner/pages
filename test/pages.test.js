import { describe, expect, it } from 'vitest';
import {
    COMPLIANCE_PAGE_IDS,
    getPageUrl,
    mountPage,
    pageIframeMarkup,
    pageIframeMarkupFor,
    parseCompliancePageId,
} from '../src/index.js';

describe('getPageUrl', () => {
    it('builds hosted asset URLs', () => {
        expect(getPageUrl(42, 'privacy-policy')).toBe(
            'https://assets.compliancebanner.com/assets/42/privacy-policy'
        );
        expect(getPageUrl(1, 'data-request', 'https://example.com/')).toBe(
            'https://example.com/assets/1/data-request'
        );
    });

    it('rejects unknown pages', () => {
        expect(() => getPageUrl(1, 'privacy')).toThrow();
    });
});

describe('parseCompliancePageId', () => {
    it('accepts known ids', () => {
        for (const id of COMPLIANCE_PAGE_IDS) {
            expect(parseCompliancePageId(id)).toBe(id);
        }
    });
});

describe('pageIframeMarkup', () => {
    it('includes src and title', () => {
        const html = pageIframeMarkup('Privacy policy', 'https://x.test/assets/1/privacy-policy');
        expect(html).toContain('src="https://x.test/assets/1/privacy-policy"');
        expect(html).toContain('title="Privacy policy"');
    });

    it('uses page-specific height', () => {
        const html = pageIframeMarkupFor(5, 'data-request');
        expect(html).toContain('/assets/5/data-request');
        expect(html).toContain('height="720"');
    });
});

describe('mountPage', () => {
    it('requires document', () => {
        expect(() => mountPage({ projectUuid: 1, page: 'privacy-policy', target: '#x' })).toThrow(
            /browser/
        );
    });
});
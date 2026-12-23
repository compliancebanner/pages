/** @typedef {'privacy-policy' | 'accessibility-statement' | 'data-request'} CompliancePageId */

export const DEFAULT_ORIGIN = 'https://assets.compliancebanner.com';

/** @type {readonly CompliancePageId[]} */
export const COMPLIANCE_PAGE_IDS = Object.freeze([
    'privacy-policy',
    'accessibility-statement',
    'data-request',
]);

/**
 * @type {readonly { id: CompliancePageId, label: string, path: string, defaultHeight: string }[]}
 */
export const COMPLIANCE_PAGES = Object.freeze([
    {
        id: 'privacy-policy',
        label: 'Privacy policy',
        path: 'privacy-policy',
        defaultHeight: '800',
    },
    {
        id: 'accessibility-statement',
        label: 'Accessibility statement',
        path: 'accessibility-statement',
        defaultHeight: '800',
    },
    {
        id: 'data-request',
        label: 'Data request form',
        path: 'data-request',
        defaultHeight: '720',
    },
]);

/**
 * @param {string} pageId
 * @returns {CompliancePageId | null}
 */
export function parseCompliancePageId(pageId) {
    if (typeof pageId !== 'string' || !pageId) return null;
    return COMPLIANCE_PAGE_IDS.includes(/** @type {CompliancePageId} */ (pageId))
        ? /** @type {CompliancePageId} */ (pageId)
        : null;
}
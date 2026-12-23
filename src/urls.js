import { COMPLIANCE_PAGES, DEFAULT_ORIGIN, parseCompliancePageId } from './constants.js';

/**
 * @param {number | string} projectUuid
 * @param {import('./constants.js').CompliancePageId | string} pageId
 * @param {string} [origin]
 * @returns {string}
 */
export function getPageUrl(projectUuid, pageId, origin = DEFAULT_ORIGIN) {
    const id = parseCompliancePageId(pageId);
    if (!id || projectUuid === undefined || projectUuid === null || projectUuid === '') {
        throw new Error('getPageUrl requires a projectUuid and a valid page id');
    }
    const spec = COMPLIANCE_PAGES.find((p) => p.id === id);
    const base = typeof origin === 'string' && origin ? origin.replace(/\/$/, '') : DEFAULT_ORIGIN;
    const path = spec?.path ?? id;
    return `${base}/assets/${projectUuid}/${path}`;
}
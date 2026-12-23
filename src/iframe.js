import { COMPLIANCE_PAGES, parseCompliancePageId } from './constants.js';
import { getPageUrl } from './urls.js';

/**
 * @param {string} title
 * @param {string} hostedUrl
 * @param {{ height?: string, maxWidth?: string }} [opts]
 */
export function pageIframeMarkup(title, hostedUrl, opts = {}) {
    const height = opts.height ?? '800';
    const maxWidth = opts.maxWidth ?? '48rem';
    const safeTitle = String(title).replace(/"/g, '&quot;');
    const safeUrl = String(hostedUrl).replace(/"/g, '&quot;');
    return `<iframe
  src="${safeUrl}"
  title="${safeTitle}"
  width="100%"
  height="${height}"
  style="border: 0; max-width: ${maxWidth};"
  loading="lazy"
></iframe>`;
}

/**
 * @param {number | string} projectUuid
 * @param {import('./constants.js').CompliancePageId | string} pageId
 * @param {string} [origin]
 * @param {{ height?: string, title?: string, maxWidth?: string }} [opts]
 */
export function pageIframeMarkupFor(projectUuid, pageId, origin, opts = {}) {
    const id = parseCompliancePageId(pageId);
    if (!id) throw new Error(`Unknown page: ${pageId}`);
    const spec = COMPLIANCE_PAGES.find((p) => p.id === id);
    const url = getPageUrl(projectUuid, id, origin);
    const title = opts.title ?? spec?.label ?? id;
    const height = opts.height ?? spec?.defaultHeight ?? '800';
    return pageIframeMarkup(title, url, { height, maxWidth: opts.maxWidth });
}
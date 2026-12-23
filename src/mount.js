import { COMPLIANCE_PAGES, DEFAULT_ORIGIN, parseCompliancePageId } from './constants.js';
import { getPageUrl } from './urls.js';

/**
 * @param {string | HTMLElement} target
 * @returns {HTMLElement}
 */
export function resolveMountTarget(target) {
    if (typeof target === 'string') {
        if (typeof document === 'undefined') {
            throw new Error('resolveMountTarget with a selector requires a browser document');
        }
        const el = document.querySelector(target);
        if (!el) throw new Error(`mountPage: no element matched selector ${target}`);
        return /** @type {HTMLElement} */ (el);
    }
    if (target && typeof target === 'object' && 'nodeType' in target) {
        return target;
    }
    throw new Error('mountPage: target must be a CSS selector or HTMLElement');
}

/**
 * @typedef {import('./constants.js').CompliancePageId} CompliancePageId
 *
 * @typedef {Object} MountPageOptions
 * @property {number | string} projectUuid
 * @property {CompliancePageId | string} page
 * @property {string | HTMLElement} target
 * @property {string} [origin]
 * @property {string} [height]
 * @property {string} [title]
 * @property {string} [maxWidth]
 * @property {'iframe' | 'link'} [mode]
 */

/**
 * Embed a hosted compliance page into a DOM node (iframe by default).
 *
 * @param {MountPageOptions} options
 * @returns {{ url: string, element: HTMLElement, destroy: () => void }}
 */
export function mountPage(options) {
    if (typeof document === 'undefined') {
        throw new Error('mountPage requires a browser environment');
    }

    const {
        projectUuid,
        page,
        target,
        origin = DEFAULT_ORIGIN,
        height,
        title,
        maxWidth = '48rem',
        mode = 'iframe',
    } = options ?? {};

    const pageId = parseCompliancePageId(page);
    if (!pageId) throw new Error(`Unknown page: ${page}`);
    const spec = COMPLIANCE_PAGES.find((p) => p.id === pageId);
    const url = getPageUrl(projectUuid, pageId, origin);
    const el = resolveMountTarget(target);
    const label = title ?? spec?.label ?? pageId;

    if (mode === 'link') {
        const a = document.createElement('a');
        a.href = url;
        a.textContent = label;
        el.replaceChildren(a);
        return {
            url,
            element: a,
            destroy: () => {
                a.remove();
            },
        };
    }

    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.title = label;
    iframe.width = '100%';
    iframe.height = height ?? spec?.defaultHeight ?? '800';
    iframe.loading = 'lazy';
    iframe.style.border = '0';
    iframe.style.maxWidth = maxWidth;
    el.replaceChildren(iframe);

    return {
        url,
        element: iframe,
        destroy: () => {
            iframe.remove();
        },
    };
}
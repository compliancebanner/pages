import { mountPage, resolveMountTarget } from './mount.js';

export {
    DEFAULT_ORIGIN,
    COMPLIANCE_PAGE_IDS,
    COMPLIANCE_PAGES,
    parseCompliancePageId,
} from './constants.js';
export { getPageUrl } from './urls.js';
export { pageIframeMarkup, pageIframeMarkupFor } from './iframe.js';
export { mountPage, resolveMountTarget } from './mount.js';

/** @type {{ mount: typeof mountPage }} */
export const Pages = {
    mount: mountPage,
};
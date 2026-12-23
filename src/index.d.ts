export type CompliancePageId =
    | 'privacy-policy'
    | 'accessibility-statement'
    | 'data-request';

export declare const DEFAULT_ORIGIN: string;
export declare const COMPLIANCE_PAGE_IDS: readonly CompliancePageId[];

export declare const COMPLIANCE_PAGES: readonly {
    id: CompliancePageId;
    label: string;
    path: string;
    defaultHeight: string;
}[];

export declare function parseCompliancePageId(pageId: string): CompliancePageId | null;

export declare function getPageUrl(
    projectUuid: number | string,
    pageId: CompliancePageId | string,
    origin?: string
): string;

export declare function pageIframeMarkup(
    title: string,
    hostedUrl: string,
    opts?: { height?: string; maxWidth?: string }
): string;

export declare function pageIframeMarkupFor(
    projectUuid: number | string,
    pageId: CompliancePageId | string,
    origin?: string,
    opts?: { height?: string; title?: string; maxWidth?: string }
): string;

export declare function resolveMountTarget(target: string | HTMLElement): HTMLElement;

export type MountPageOptions = {
    projectUuid: number | string;
    page: CompliancePageId | string;
    target: string | HTMLElement;
    origin?: string;
    height?: string;
    title?: string;
    maxWidth?: string;
    mode?: 'iframe' | 'link';
};

export declare function mountPage(options: MountPageOptions): {
    url: string;
    element: HTMLElement;
    destroy: () => void;
};

export declare const Pages: {
    mount: typeof mountPage;
};
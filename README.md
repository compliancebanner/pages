# @compliancebanner/pages

Embed ComplianceBanner **privacy policy**, **accessibility statement**, and **DSAR data request** pages on your own routes (React, Next.js, Vue, or vanilla JS).

Published to npm as `@compliancebanner/pages`. Source repository: [github.com/compliancebanner/pages](https://github.com/compliancebanner/pages).

## Install

```bash
npm install @compliancebanner/pages
```

## Usage

```javascript
import { mountPage } from '@compliancebanner/pages';

mountPage({
  projectUuid: 'YOUR_PROJECT_UUID',
  page: 'privacy-policy', // privacy-policy | accessibility-statement | data-request
  target: '#privacy-policy-root',
});
```

`mountPage` returns `{ url, element, destroy }` for SPA teardown.

Optional: `height`, `title`, `mode: 'link'`.

Exports also include `Pages.mount`, `getPageUrl`, `pageIframeMarkup`, and `COMPLIANCE_PAGE_IDS`.

## Pair with the widget

```bash
npm install @compliancebanner/widget
```

```javascript
import { Widget } from '@compliancebanner/widget';
import { getPageUrl } from '@compliancebanner/pages';

Widget.init({
  projectUuid: 'YOUR_PROJECT_UUID',
  privacyPolicyUrl: getPageUrl({ projectUuid: 'YOUR_PROJECT_UUID', page: 'privacy-policy' }),
  accessibilityStatementUrl: getPageUrl({
    projectUuid: 'YOUR_PROJECT_UUID',
    page: 'accessibility-statement',
  }),
});
```

## Documentation

[Compliance pages NPM guide](https://compliancebanner.com/help/integrations/pages)

## License

MIT - see [LICENSE](./LICENSE).
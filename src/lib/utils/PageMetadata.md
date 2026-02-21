# Page Metadata System

This system provides a standardized way of defining metadata for each page in your application, including mandatory titles and optional breadcrumb names.

## Overview

The page metadata system ensures that:

1. Every page has a required title
2. Breadcrumb names can be customized independently from page titles
3. Metadata is type-safe and validated at runtime
4. The layout system automatically uses this metadata

## Usage

### In Page Loaders

To define metadata for a page, use the `validatePageMetadata` function in your page loader:

```typescript
// src/routes/[[lang=langCode]]/your-page/+page.ts
import type { PageLoad } from './$types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';

export const load: PageLoad = async ({ parent }) => {
	const parentData = await parent();

	// Define page metadata
	const metadata: PageMetadata = validatePageMetadata({
		title: 'Your Page Title', // Required
		breadcrumbName: 'Short Name', // Optional - different name for breadcrumbs
		description: 'Page description for SEO', // Optional
		canonical: 'https://example.com/custom-url' // Optional
	});

	return {
		...parentData,
		metadata
	};
};
```

### In Components

For components that represent entire pages, you can export a metadata property:

```svelte
<script lang="ts">
	import type { PageMetadata } from '$lib/types';

	// Define the page metadata
	export const metadata: PageMetadata = {
		title: 'Component Page Title',
		breadcrumbName: 'Component' // Optional
	};
</script>
```

Then in your page file, you can import and use the component's metadata:

```typescript
// src/routes/[[lang=langCode]]/component-page/+page.ts
import type { PageLoad } from './$types';
import { metadata } from '$lib/YourComponent.svelte';

export const load: PageLoad = async ({ parent }) => {
	const parentData = await parent();

	return {
		...parentData,
		metadata
	};
};
```

## Structure

The page metadata includes:

| Property       | Type   | Required | Description                      |
| -------------- | ------ | -------- | -------------------------------- |
| title          | string | Yes      | The page title                   |
| breadcrumbName | string | No       | Alternative name for breadcrumbs |
| description    | string | No       | Meta description for SEO         |
| canonical      | string | No       | Custom canonical URL             |

## Integration with Layout

The metadata is automatically used by the layout system to:

1. Set the page title in the browser
2. Generate proper breadcrumbs
3. Add meta tags for SEO

No additional configuration is needed once you've defined the metadata in your page loader.

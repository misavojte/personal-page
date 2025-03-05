# Mandatory Page Metadata

In our application, **every page must define metadata** with at least a title property. This document explains how to implement this requirement.

## Why is Page Metadata Required?

1. **Consistency**: Ensures all pages have proper titles and breadcrumb information
2. **SEO**: Improves search engine optimization with proper page titles and descriptions
3. **User Experience**: Creates a consistent navigation experience with proper breadcrumbs
4. **Type Safety**: Enforces type checking for page metadata properties

## Requirements

Each page must define:

- **title**: (mandatory) - The page title displayed in the browser and in the page header
- **breadcrumbName**: (optional) - Alternative name used in breadcrumb navigation if different from title

Additional optional properties:
- **description**: SEO meta description
- **canonical**: Custom canonical URL

## How to Implement

### In Page Loaders (.ts files)

```typescript
// src/routes/[[lang=langCode]]/your-page/+page.ts
import type { PageLoad } from './$types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';

export const load: PageLoad = async ({ parent, route }) => {
    const parentData = await parent();
    
    // Define page metadata (title is mandatory)
    const metadata: PageMetadata = validatePageMetadata({
        title: 'Your Page Title',
        breadcrumbName: 'Short Name', // Optional
        description: 'Page description' // Optional
    }, route.id);
    
    return {
        ...parentData,
        metadata
    };
};
```

### In Page Components (.svelte files)

If your page is primarily defined in a component file, use this pattern:

```svelte
<!-- src/lib/YourComponent.svelte -->
<script lang="ts">
    import type { PageMetadata } from '$lib/types';
    
    // Define the page metadata (title is mandatory)
    export const metadata: PageMetadata = {
        title: 'Component Page Title',
        breadcrumbName: 'Component' // Optional
    };
    
    // Rest of your component script...
</script>

<!-- Component template -->
```

Then import it in your page file:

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

### Using Reactive Metadata in Page Components

For pages where you need to use reactive values from stores or user interactions to set metadata:

```svelte
<!-- src/routes/[[lang=langCode]]/reactive-page/+page.svelte -->
<script lang="ts">
    import { onMount } from 'svelte';
    import LL from '../../../i18n/i18n-svelte';
    import { setPageMetadata, updatePageMetadata } from '$lib/stores/pageMetadata';
    import YourStore from '$lib/stores/yourStore';
    
    // Set initial metadata on mount
    onMount(() => {
        setPageMetadata({
            title: 'Initial Page Title',
            breadcrumbName: 'Initial Name',
            description: 'Initial description'
        });
    });
    
    // Reactively update metadata when store values change
    $: if ($YourStore) {
        updatePageMetadata({
            title: `Updated Title: ${$YourStore.value}`,
            description: `Updated description based on ${$YourStore.value}`
        });
    }
</script>

<!-- Your page content -->
```

This approach is especially useful when:
- You need to use reactive store values in your metadata
- The page title needs to change based on user interactions
- You're working with dynamic data that affects the metadata

## Validation

The system will validate page metadata in several ways:

1. **Development Mode**: Shows a red error banner for pages with missing metadata
2. **Build Process**: The build will fail if any page is missing metadata (using the `check:metadata` script)
3. **Runtime**: Pages with missing metadata will show appropriate errors

You can also run the metadata checker manually:

```bash
npm run check:metadata
```

## Examples

### Basic Example

```typescript
const metadata = validatePageMetadata({
    title: 'Contact Page'
});
```

### Complete Example

```typescript
const metadata = validatePageMetadata({
    title: 'Bibliography',
    breadcrumbName: 'Papers',
    description: 'Academic publications and research papers',
    canonical: 'https://example.com/publications'
});
```

### i18n Example

```typescript
const metadata = validatePageMetadata({
    title: $LL.contact.title(),
    description: $LL.contact.description()
});
```

### Reactive Store Example

```typescript
// Using a derived store for metadata
import { derived } from 'svelte/store';
import { myDataStore } from '$lib/stores/myData';

const metadata = derived(myDataStore, ($myData) => ({
    title: $myData ? `${$myData.name} - Details` : 'Loading...',
    breadcrumbName: $myData?.shortName || 'Details',
    description: $myData?.description || 'Loading page details...'
}));

// Then in your page.ts
export const load = () => ({
    metadata: metadata.get() // Get the initial value
});

// And in your page.svelte
import { setPageMetadata } from '$lib/stores/pageMetadata';
import { metadata } from './metadata';

// Update the metadata when the store changes
$: setPageMetadata($metadata);
```

## Troubleshooting

If the build fails with a metadata error:

1. Check the error message to identify which page is missing metadata
2. Add the required metadata to that page's loader or component
3. Run `npm run check:metadata` to verify your changes
4. Re-run the build
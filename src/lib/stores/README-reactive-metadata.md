# Using Reactive Metadata in Page Components

This document explains how to use reactive metadata in your Svelte page components.

## Overview

The page metadata system now supports reactively updating metadata from page components using a store-based approach. This is particularly useful when:

- You need to use reactive store values in your metadata
- The page title needs to change based on user interactions
- You're working with dynamic data that affects the metadata

## The `pageMetadata` Store System

The implementation consists of several parts:

1. **`clientMetadata`**: A writable store that holds client-side metadata updates
2. **`pageMetadata`**: A derived store that combines server and client metadata
3. **Helper functions**: `setPageMetadata()`, `updatePageMetadata()`, and `resetPageMetadata()`

## Basic Usage

### Import the necessary functions

```typescript
import { setPageMetadata, updatePageMetadata } from '$lib/stores/pageMetadata';
```

### Set initial metadata when the component mounts

```typescript
onMount(() => {
    setPageMetadata({
        title: 'Initial Page Title',
        breadcrumbName: 'Initial Name',
        description: 'Initial description'
    });
});
```

### Update metadata reactively

```typescript
// Using a reactive statement
$: if (yourReactiveValue) {
    updatePageMetadata({
        title: `Updated Title: ${yourReactiveValue}`,
        description: `Updated description based on ${yourReactiveValue}`
    });
}
```

## Complete Example

```svelte
<!-- src/routes/[[lang=langCode]]/your-page/+page.svelte -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { setPageMetadata, updatePageMetadata } from '$lib/stores/pageMetadata';
    
    // Example of a reactive value
    let counter = 0;
    
    // Set initial metadata
    onMount(() => {
        setPageMetadata({
            title: 'Example Page',
            breadcrumbName: 'Example',
            description: 'This is an example page with reactive metadata'
        });
    });
    
    // Update metadata when counter changes
    $: if (counter > 0) {
        updatePageMetadata({
            title: `Example Page (${counter})`,
            description: `Example description - Counter: ${counter}`
        });
    }
    
    function incrementCounter() {
        counter += 1;
    }
</script>

<div>
    <button on:click={incrementCounter}>
        Increment Counter ({counter})
    </button>
</div>
```

## Using with Svelte Stores

You can easily integrate this with your existing Svelte stores:

```typescript
import { myStore } from '$lib/stores/myStore';

// Update metadata whenever the store changes
$: if ($myStore) {
    updatePageMetadata({
        title: `Page for ${$myStore.name}`,
        description: $myStore.description
    });
}
```

## Best Practices

1. **Set initial metadata in `onMount`**: This ensures your page has metadata as soon as possible
2. **Use reactive statements for updates**: This keeps your metadata in sync with your data
3. **Only update what changes**: Use `updatePageMetadata()` to update only specific fields
4. **Reset when leaving**: Consider calling `resetPageMetadata()` in `onDestroy()` if needed
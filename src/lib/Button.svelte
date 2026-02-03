<script lang="ts">
	import { BUTTON_LG, BUTTON_SM } from './styles/typography';

	export let href: string | undefined = undefined;
	export let target: string | undefined = undefined;
	export let size: 'sm' | 'lg' = 'lg';
	export let isIcon = false;
	export let name: string | undefined = undefined;
	export let additionalClasses: string | undefined = undefined;

	// Use the typography constants
	$: classes = (size === 'lg' ? BUTTON_LG : BUTTON_SM) + ' group';

	$: if (isIcon) {
		classes += ' aspect-square rounded-full p-0 flex items-center justify-center';
	}
</script>

{#if href}
	<a {href} {target} class={classes + ' ' + additionalClasses}>
		<slot />
	</a>
{:else}
	<button {name} aria-label={name} on:click class={classes + ' ' + additionalClasses}>
		<slot>No slot content</slot>
	</button>
{/if}

<script lang="ts">
	export let href: string | undefined = undefined;
	export let size: 'sm' | 'lg' = 'lg';
	export let isIcon = false;
	export let name: string | undefined = undefined;

	const baseClasses =
		'shrink-0 leading-none bg-primary-dark px-4 inline-flex items-center justify-center text-white font-semibold transition-all duration-200 ease-in-out hover:bg-opacity-90 hover:shadow-lg hover:shadow-primary-dark/20 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background';

	$: classes =
		size === 'lg'
			? `${baseClasses} h-10 w-fit py-1 text-base`
			: `${baseClasses} select-none text-sm py-2`;

	$: if (isIcon) {
		classes += ' aspect-square rounded-full p-0 flex items-center justify-center';
	}
</script>

{#if href}
	<a {href} class={classes}>
		<slot />
	</a>
{:else}
	<button {name} aria-label={name} on:click class={classes}>
		<slot>No slot content</slot>
	</button>
{/if}

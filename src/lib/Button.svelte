<script lang="ts">
	export let href: string | undefined = undefined;
	export let target: string | undefined = undefined;
	export let size: 'sm' | 'lg' = 'lg';
	export let isIcon = false;
	export let name: string | undefined = undefined;
	export let additionalClasses: string | undefined = undefined;

	// Use direct Tailwind classes instead of constants
	$: classes =
		(size === 'lg'
			? 'h-10 w-fit py-1 text-base shrink-0 leading-none bg-primary-dark px-4 inline-flex items-center justify-center text-white font-semibold hover:bg-transparent hover:text-primary-dark transition-all duration-300 rounded-xl'
			: 'h-8 w-fit select-none text-sm py-1 shrink-0 leading-none bg-primary-dark px-4 inline-flex items-center justify-center text-white font-semibold hover:bg-transparent hover:text-primary-dark transition-all duration-300 rounded-xl') +
		' group';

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

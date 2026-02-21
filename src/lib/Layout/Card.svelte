<script lang="ts">
	import LL from '../../i18n/i18n-svelte';

	/**
	 * Main title of the card
	 */
	export let title: string = '';

	/**
	 * Secondary metadata (e.g., date, ID, role)
	 */
	export let metadata: string | string[] | undefined = undefined;

	/**
	 * Main description text
	 */
	export let description: string | undefined = undefined;

	/**
	 * Link for the card. If provided, the whole card becomes a link.
	 */
	export let href: string | undefined = undefined;

	/**
	 * Is the card interactive (hover effects)
	 */
	export let interactive: boolean = !!href;

	/**
	 * Is the card part of a group (no individual border/rounded corners)
	 */
	export let grouped: boolean = false;

	/**
	 * Custom classes for the card container
	 */
	export let additionalClasses: string = '';

	/**
	 * Should the card take full width in a grid (e.g. CardGroup)
	 */
	export let fullWidth: boolean = true;

	$: metadataArray = Array.isArray(metadata) ? metadata : metadata ? [metadata] : [];

	$: baseStyle = `p-4 sm:p-5 md:p-6 transition-all duration-300 w-full text-left flex flex-col h-full
		${!grouped ? 'bg-divider rounded-xl' : 'bg-divider'}
		${interactive ? 'hover:bg-primary/[0.08] cursor-pointer' : ''}`;
</script>

{#if href}
	<a
		{href}
		class="group block no-underline h-full {fullWidth
			? 'col-span-full'
			: 'col-span-1'} {additionalClasses}"
	>
		<div class={baseStyle}>
			<div class="flex-1">
				<!-- Icon on top if provided -->
				{#if $$slots.icon}
					<div
						class="mb-2.5 sm:mb-3 text-primary-dark group-hover:text-primary transition-all duration-200 w-fit"
					>
						<slot name="icon" />
					</div>
				{/if}

				<!-- Title -->
				{#if title}
					<h3
						class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-1.5 transition-colors duration-200"
					>
						<span
							class="transition-colors duration-200 group-hover:text-primary underline decoration-2 underline-offset-4 decoration-neutral-400 dark:decoration-neutral-500 group-hover:decoration-primary"
						>
							{title}
						</span>
					</h3>
				{/if}

				<!-- Metadata -->
				{#if metadataArray.length > 0}
					<div class="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 mb-3">
						{#each metadataArray as item, i}
							<div class="text-[13px] text-neutral-500 dark:text-neutral-400">
								{item}
							</div>
							{#if i < metadataArray.length - 1}
								<span class="text-neutral-300 dark:text-neutral-600 text-xs">&bull;</span>
							{/if}
						{/each}
					</div>
				{/if}

				<!-- Custom Slot or Description -->
				{#if description}
					<p
						class="text-sm text-neutral-500 dark:text-neutral-400 leading-[1.65] mb-2 line-clamp-3"
					>
						{description}
					</p>
				{/if}

				<slot />
			</div>
		</div>
	</a>
{:else}
	<div class="{baseStyle} {fullWidth ? 'col-span-full' : 'col-span-1'} {additionalClasses}">
		<div class="flex-1">
			<!-- Icon on top if provided -->
			{#if $$slots.icon}
				<div class="mb-2.5 sm:mb-3 text-primary-dark w-fit">
					<slot name="icon" />
				</div>
			{/if}

			<!-- Title -->
			{#if title}
				<h3
					class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-1.5 transition-colors duration-200"
				>
					{title}
				</h3>
			{/if}

			<!-- Metadata -->
			{#if metadataArray.length > 0}
				<div class="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 mt-1.5">
					{#each metadataArray as item, i}
						<div class="text-[13px] text-neutral-500 dark:text-neutral-400">
							{item}
						</div>
						{#if i < metadataArray.length - 1}
							<span class="text-neutral-300 dark:text-neutral-600 text-xs">&bull;</span>
						{/if}
					{/each}
				</div>
			{/if}

			<!-- Custom Slot or Description -->
			{#if description}
				<p class="text-sm text-neutral-500 dark:text-neutral-400 leading-[1.65] mb-2">
					{description}
				</p>
			{/if}

			<slot />
		</div>
	</div>
{/if}

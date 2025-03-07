<script lang="ts">
	import LL from '../../i18n/i18n-svelte';
	export let href: string;
	export let content: string;
	export let description: string | undefined = undefined;
</script>

<a
	{href}
	class="group block bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 ease-out backdrop-blur-sm hover:translate-y-[-4px] transform"
>
	<div class="flex items-start w-full justify-between">
		<div class="flex gap-x-4 items-start">
			<div
				class="w-8 h-8 inline-flex items-center justify-center text-primary-dark group-hover:text-primary transition-all group-hover:scale-110 duration-200"
			>
				<slot />
			</div>
			<div class="flex-1">
				<span class="dark:text-neutral-100 text-neutral-800 text-md sm:text-lg leading-none block">
					{content}
				</span>
				{#if description}
					<p class="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-snug">
						{description}
					</p>
				{/if}

				<!-- Integrated action text below description -->
				<div
					class="inline-flex items-center mt-2.5 text-primary-dark text-sm font-medium group-hover:text-primary transform group-hover:scale-105 transition-all duration-200"
				>
					<span class="mr-1">{$LL.common.actions.explore()}</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="2"
						stroke="currentColor"
						class="w-3.5 h-3.5 group-hover:scale-110"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
						/>
					</svg>
				</div>
			</div>
		</div>
	</div>
</a>

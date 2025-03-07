<script lang="ts">
	import LL from '../../i18n/i18n-svelte';
	import UnderlyingCard from './UnderlyingCard.svelte';
	import { HEADING_THREE, BODY_SMALL, ACTION_LINK } from '../styles/typography';

	export let href: string;
	export let content: string;
	export let description: string | undefined = undefined;
</script>

<a {href} class="group block hover:translate-y-[-4px] transition-all duration-300 ease-out">
	<UnderlyingCard
		variant="light"
		additionalClasses="flex items-start w-full justify-between h-full"
	>
		<div class="flex gap-x-4 items-start">
			<div
				class="w-8 h-8 inline-flex items-center justify-center text-primary-dark group-hover:text-primary transition-all group-hover:scale-110 duration-200"
			>
				<slot />
			</div>
			<div class="flex-1">
				<span class={HEADING_THREE}>
					{content}
				</span>
				{#if description}
					<p class={BODY_SMALL + ' mt-1.5'}>
						{description}
					</p>
				{/if}

				<!-- Integrated action text below description -->
				<div
					class={ACTION_LINK +
						' mt-2.5 transform group-hover:scale-105 transition-all duration-200'}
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
	</UnderlyingCard>
</a>

<script lang="ts">
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import Button from './Button.svelte';
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12">
			<!-- Image on the left -->
			<div
				class="w-full md:w-1/2 max-w-[500px] mx-auto overflow-hidden rounded-2xl shadow-lg border border-divider"
			>
				<img
					src="{base}/gazeplotter.jpg"
					alt="GazePlotter Dashboard"
					width="1117"
					height="725"
					class="w-full h-auto object-cover"
				/>
			</div>

			<!-- Text on the right -->
			<div class="w-full md:w-1/2 flex flex-col gap-3 sm:gap-4 text-center md:text-left">
				<TitleSectionFact margin={false}>
					{$LL.landing.gazeplotter.title()}
				</TitleSectionFact>
				<p class="text-neutral-600 dark:text-neutral-300 leading-[1.7]">
					{$LL.landing.gazeplotter.description()}
				</p>
				<div class="mt-2 flex justify-center md:justify-start">
					<Button href="https://gazeplotter.com" target="_blank">
						{$LL.landing.gazeplotter.visit()}
					</Button>
				</div>
			</div>
		</div>
	</div>
</section>

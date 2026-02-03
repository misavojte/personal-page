<script lang="ts">
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import Section from './Layout/Section.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import { BODY_REGULAR } from './styles/typography';
	import Button from './Button.svelte';
</script>

<Section>
	<Container>
		<div class="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12">
			<!-- Image on the left -->
			<div
				class="w-full md:w-1/2 max-w-[500px] mx-auto overflow-hidden rounded-2xl shadow-lg border border-divider"
			>
				<img
					src="{base}/gazeplotter.jpg"
					alt="GazePlotter Dashboard"
					class="w-full h-auto object-cover"
				/>
			</div>

			<!-- Text on the right -->
			<div class="w-full md:w-1/2 flex flex-col gap-3 sm:gap-4 text-center md:text-left">
				<TitleSectionFact margin={false}>
					{$LL.landing.gazeplotter.title()}
				</TitleSectionFact>
				<p class={BODY_REGULAR}>
					{$LL.landing.gazeplotter.description()}
				</p>
				<div class="mt-2 flex justify-center md:justify-start">
					<Button href="https://gazeplotter.com" target="_blank">
						{$LL.landing.gazeplotter.visit()}
					</Button>
				</div>
			</div>
		</div>
	</Container>
</Section>

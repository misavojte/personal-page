<script lang="ts">
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import Button from './Button.svelte';

	export let title: string;
	export let description: string;
	export let imageSrc: string;
	export let imageAlt: string;
	export let href: string;
	export let buttonText: string;
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12">
			<!-- Text and heading and buttons on the left -->
			<div
				class="w-full md:w-1/2 flex flex-col gap-3 sm:gap-4 text-center md:text-left order-2 md:order-1"
			>
				<TitleSectionFact margin={false}>
					{title}
				</TitleSectionFact>
				<p class="text-neutral-600 dark:text-neutral-300 leading-[1.7]">
					{description}
				</p>
				<div class="mt-2 flex justify-center md:justify-start">
					<Button {href} target="_blank">
						{buttonText}
					</Button>
				</div>
			</div>

			<!-- Image on the right -->
			<div
				class="w-full md:w-1/2 max-w-[500px] mx-auto overflow-hidden rounded-2xl shadow-lg border border-divider order-1 md:order-2"
			>
				<img
					src={imageSrc}
					alt={imageAlt}
					width="1117"
					height="725"
					class="w-full h-auto object-cover"
				/>
			</div>
		</div>
	</div>
</section>

<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import Button from './Button.svelte';
</script>

<!-- About Section -->
<section class="mb-16 md:mb-24 last:mb-0">
	<!-- Divider Top -->
	<div
		class="max-w-screen-lg w-full mx-auto px-5 sm:px-6 md:px-8 flex flex-col items-center mb-16 md:mb-24"
	>
		<div class="w-full border-t-2 border-divider"></div>
	</div>

	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<!-- Two-column: text + photo -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
			<!-- Column 1: Heading, Text, Buttons -->
			<div class="flex flex-col justify-center">
				<!-- About heading -->
				<div class="mb-6">
					<h3 class="text-xl font-semibold text-primary sm:text-2xl">
						{$LL.landing.aboutme.title()}
					</h3>
				</div>

				<p class="text-neutral-600 dark:text-neutral-300 leading-[1.7] mb-8">
					{$LL.landing.aboutme.content()}
				</p>

				<div class="flex flex-wrap gap-3 justify-center md:justify-start">
					<Button href={$LL.LINK('/cv/')}>
						{$LL.landing.aboutme.more()}
					</Button>

					<Button href={$LL.LINK('/contact/')}>
						{$LL.contact.title()}
					</Button>
				</div>
			</div>

			<!-- Column 2: Image -->
			<div class="flex items-start justify-center md:justify-start">
				<img
					src="{base}/vojtechovska_michaela_tourist.png"
					alt="Michaela Vojtechovska"
					class="w-full max-w-xs rounded-2xl object-cover shadow-md"
				/>
			</div>
		</div>
	</div>
</section>

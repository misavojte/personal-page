<script lang="ts">
	import { locale, LL } from '../i18n/i18n-svelte';
	import { personal } from './data/personal';
	import { orcid, email } from './data/socials';

	const lastRevisedDate = '02.02.2026';

	$: l = $locale as 'en' | 'cs';
	$: name = personal.name[l] || personal.name.en;
</script>

<footer class="mt-12 md:mt-16">
	<div class="max-w-screen-lg mx-auto border-t-2 border-divider">
		<div
			class="max-w-md w-full mx-auto px-6 sm:max-w-4xl py-6 md:py-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0"
		>
			<div
				class="flex flex-col items-center md:items-start gap-1 text-xs font-light text-neutral-500 dark:text-neutral-400"
			>
				<span class="leading-none">
					{name}, CC BY 4.0
				</span>
				<span class="leading-none">
					{$LL.footer.lastRevised(lastRevisedDate)}
				</span>
			</div>

			<div
				class="flex flex-col items-center md:items-end gap-1 text-xs font-light text-neutral-500 dark:text-neutral-400"
			>
				<span
					class="leading-none hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
				>
					ORCID: {orcid.replace('https://orcid.org/', '')}
				</span>
				<span
					class="leading-none hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
				>
					{email}
				</span>
			</div>
		</div>
	</div>
</footer>

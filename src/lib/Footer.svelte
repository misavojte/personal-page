<script lang="ts">
	import { locale, LL } from '../i18n/i18n-svelte';
	import Container from './Layout/Container.svelte';
	import { personal } from './data/personal';
	import { github, orcid, email, researchGate } from './data/socials';

	const lastRevisedDate = '02.02.2026';

	$: l = $locale as 'en' | 'cs';
	$: name = personal.name[l] || personal.name.en;
	$: role = personal.title[l] || personal.title.en;
	$: affiliation = personal.affiliations[0]?.title[l] || personal.affiliations[0]?.title.en;
</script>

<footer class="group relative mt-24 border-t border-divider py-12">
	<div
		class="absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-divider bg-white"
		aria-hidden="true"
	></div>
	<Container>
		<div class="flex flex-col items-center gap-10">
			<!-- Identity & Meta -->
			<div class="flex flex-col items-center gap-2 text-center">
				<span class="text-base text-neutral-800 font-semibold">
					{name}
				</span>
				<div class="flex flex-col items-center gap-1 text-sm text-neutral-600">
					<span>{role}</span>
					<span class="opacity-90">{affiliation}</span>
				</div>
			</div>

			<!-- Contact Info (Text Only) -->
			<div class="flex flex-col items-center gap-1 text-sm text-neutral-600">
				<span>ORCID: {orcid.replace('https://orcid.org/', '')}</span>
				<span>{email}</span>
			</div>

			<!-- Provenance -->
			<span class="text-xs text-neutral-500">
				{$LL.footer.lastRevised(lastRevisedDate)}
			</span>
		</div>
	</Container>
</footer>

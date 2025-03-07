<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import PropertyListLink from './Layout/PropertyListLink.svelte';
	import Section from './Layout/Section.svelte';
	import { socials } from './data/socials';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import { personal } from './data/personal';
	import PropertyList from './Layout/PropertyList.svelte';
	import { locale } from '../i18n/i18n-svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';

	const { address } = personal;
	$: addressEntries = [
		{
			title: $LL.contact.address.name(),
			content: address.name
		},
		{
			title: $LL.contact.address.street(),
			content: address.street[$locale]
		},
		{
			title: $LL.contact.address.city(),
			content: address.city[$locale]
		},
		{
			title: $LL.contact.address.zip(),
			content: address.zip
		},
		{
			title: $LL.contact.address.country(),
			content: address.country[$locale]
		}
	];
</script>

<div class="mb-24 mt-24">
	<Container>
		<section class="relative">
			<!-- Header with icon -->
			<div class="flex items-center mb-8">
				<div
					class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5zm.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1h-4zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1h-2zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1h-2z"
						/>
					</svg>
				</div>
				<div>
					<TitleSectionFact margin={false}>{$LL.contact.howToReach()}</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.contact.connectWithThePerson()}</TitleSectionCatchphrase>
				</div>
			</div>

			<!-- Introduction text with enhanced styling -->
			<div class="mb-10 max-w-prose">
				<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
					{$LL.contact.text()}
				</p>
				<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
					{$LL.contact.description()}
				</p>
			</div>

			<!-- Digital Communication Section -->
			<section class="mb-12">
				<div class="flex items-center mb-6">
					<TitleSectionFact>{$LL.contact.digitalCommunication()}</TitleSectionFact>
				</div>
				<div
					class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm rounded-lg border border-primary-dark/10 p-6"
				>
					<PropertyListLink
						label={$LL.contact.title()}
						items={socials.map(({ label, href, shortHref }) => ({
							title: label,
							href,
							label: shortHref
						}))}
					/>
				</div>
			</section>

			<!-- Physical Address Section -->
			<section class="mb-8">
				<div class="flex items-center mb-6">
					<TitleSectionFact>{$LL.contact.physicalAddress()}</TitleSectionFact>
				</div>
				<div
					class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm rounded-lg border border-primary-dark/10 p-6"
				>
					<PropertyList label={$LL.contact.physicalAddress()} items={addressEntries} />
				</div>
			</section>
		</section>
	</Container>
</div>

<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import PropertyListLink from './Layout/PropertyListLink.svelte';
	import { socials } from './data/socials';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import { personal } from './data/personal';
	import PropertyList from './Layout/PropertyList.svelte';
	import { locale } from '../i18n/i18n-svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Icon from './Layout/Icon.svelte';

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
				<div class="border-l-4 border-primary-dark pl-4">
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
					<div class="border-l-4 border-primary-dark pl-4">
						<TitleSectionFact>{$LL.contact.digitalCommunication()}</TitleSectionFact>
					</div>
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
					<div class="border-l-4 border-primary-dark pl-4">
						<TitleSectionFact>{$LL.contact.physicalAddress()}</TitleSectionFact>
					</div>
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

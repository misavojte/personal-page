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
		<Section borderBottom={false}>
			<TitleSectionFact margin={false}>{$LL.contact.howToReach()}</TitleSectionFact>
			<Section>
				<TitleSectionCatchphrase>{$LL.contact.connectWithThePerson()}</TitleSectionCatchphrase>
				<div class="flex flex-col gap-4 my-4 text-neutral-400">
					<p>{$LL.contact.text()}</p>
					<p>
						<span class="block mb-6">
							{$LL.contact.description()}
						</span>
					</p>
				</div>
			</Section>
			<Section>
				<TitleSectionFact>{$LL.contact.digitalCommunication()}</TitleSectionFact>
				<PropertyListLink
					label={$LL.contact.title()}
					items={socials.map(({ label, href, shortHref }) => ({
						title: label,
						href,
						label: shortHref
					}))}
				/>
			</Section>
			<Section borderBottom={false}>
				<TitleSectionFact>{$LL.contact.physicalAddress()}</TitleSectionFact>
				<PropertyList label={$LL.contact.physicalAddress()} items={addressEntries} />
			</Section>
		</Section>
	</Container>
</div>

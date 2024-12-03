<script lang="ts">
	import Section from './Layout/Section.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import { socials } from './data/socials';
	import PropertyListLink from './Layout/PropertyListLink.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Section>
	<TitleSectionSub>{$LL.contact.title()}</TitleSectionSub>
	<PropertyListLink
		label={$LL.contact.title()}
		items={socials.map(({ label, href, shortHref }) => ({
			title: label,
			href,
			label: shortHref
		}))}
	/>
</Section>

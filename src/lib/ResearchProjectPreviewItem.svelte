<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { ResearchProjectParsed } from './service/researchProjectsService';
	import Card from './Layout/Card.svelte';

	export let item: ResearchProjectParsed;

	// Item URL for navigation
	$: itemUrl = $LL.LINK(`/research-grants/${item.slug}/`);
</script>

<Card
	additionalClasses="research-project-item"
	grouped={true}
	href={itemUrl}
	title={item.name[$locale]}
	metadata={[
		item.identificationNumber,
		`${item.myRole.title[$locale]} (${item.myRoleFormatted.typeLabel})`
	]}
	description={item.shortDescription[$locale]}
	actionLabel={$LL.common.readMore()}
/>

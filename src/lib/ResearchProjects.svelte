<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import { getLatestResearchProjects } from './service/researchProjectsService';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ArchiveTemplate from './ArchiveTemplate.svelte';

	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	const projects = getLatestResearchProjects();
</script>

<ArchiveTemplate items={projects} pageSize={10} let:paginatedItems>
	<div slot="header" class="flex items-center" let:currentPage let:totalPages>
		<TitleSectionFact margin={false}
			>{$LL.researchProjects.subtitle()} ({$LL.pagination.title(
				currentPage,
				totalPages
			)})</TitleSectionFact
		>
	</div>

	<div class="research-projects-container">
		{#if paginatedItems.length === 0}
			<div class="text-center py-12 text-neutral-500 dark:text-neutral-400">
				<p>No research projects found.</p>
			</div>
		{:else}
			<CardGroup>
				{#each paginatedItems as item (item.id)}
					{@const itemUrl = $LL.LINK(`/research-grants/${item.slug}/`)}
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
				{/each}
			</CardGroup>
		{/if}
	</div>
</ArchiveTemplate>

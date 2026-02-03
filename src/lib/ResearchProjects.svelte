<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import { getLatestResearchProjects } from './service/researchProjectsService';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	const projects = getLatestResearchProjects();
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>{$LL.researchProjects.title()}</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<div class="research-projects-container">
				{#if projects.length === 0}
					<div class="text-center py-12 text-neutral-500 dark:text-neutral-400">
						<p>No research projects found.</p>
					</div>
				{:else}
					<CardGroup>
						{#each projects as item (item.id)}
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
		</div>
	</div>
</section>

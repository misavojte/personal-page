<script lang="ts">
	import { Heading } from 'flowbite-svelte';
	import Section from './Section.svelte';
	import { socials } from './data/socials';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import LL from '../i18n/i18n-svelte';
	import ButtonLink from './ButtonLink.svelte';

	const email = socials[0];
</script>

<Section title={$LL.contact.title()}>
	<section>
		{#each socials as { label, href, shortHref }}
			<LayoutPropertyLine>
				<Heading tag="h3" slot="left" class="text-md font-semibold text-inherit leading-snug"
					>{label}</Heading
				>
				<a
					{href}
					target="_blank"
					slot="right"
					rel="noopener noreferrer"
					class="font-normal text-gray-500 dark:text-gray-400 text-md hover:text-neutral-900 dark:hover:text-white"
				>
					{shortHref}
				</a>
			</LayoutPropertyLine>
		{/each}
	</section>
</Section>

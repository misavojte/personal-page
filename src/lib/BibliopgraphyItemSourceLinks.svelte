<script lang="ts">
	import ButtonLink from './ButtonLink.svelte';
	import LL from '../i18n/i18n-svelte';
	import Section from './Section.svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import { LinkOutline } from 'flowbite-svelte-icons';

	export let researchGate: string;
	export let originalSource: string;
</script>

<LayoutPropertyLine>
	<svelte:fragment slot="left">
		<LinkOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
		<span class="ms-2">{$LL.bibliography.item.links()}</span>
	</svelte:fragment>
	<ul class="inline-flex gap-x-2" slot="right">
		<li>
			<ButtonLink href={researchGate} size="sm">ResearchGate</ButtonLink>
		</li>
		<li>
			<ButtonLink href={originalSource} size="sm">
				{$LL.bibliography.item.originalSource()}
			</ButtonLink>
		</li>
	</ul>
</LayoutPropertyLine>

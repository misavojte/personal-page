<script lang="ts">
	import ButtonLink from './ButtonLink.svelte';
	import LL from '../i18n/i18n-svelte';
	import Section from './Section.svelte';

	export let researchGate: string;
	export let originalSource: string;
</script>

<Section title={$LL.bibliography.item.links()}>
	<div class="inline-flex gap-4 mt-1.5 justify-start items-start">
		<ButtonLink href={researchGate}>ResearchGate</ButtonLink>
		<ButtonLink href={originalSource}>{$LL.bibliography.item.originalSource()}</ButtonLink>
	</div>
</Section>

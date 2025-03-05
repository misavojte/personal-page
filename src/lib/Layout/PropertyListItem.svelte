<script lang="ts">
	import TitleSectionSub from './TitleSectionSub.svelte';

	export let title: string;
</script>

<li
	class="mb-2 first:mt-4"
	role="listitem"
	aria-labelledby="property-{title.toLowerCase().replace(/\s+/g, '-')}"
>
	<TitleSectionSub id="property-{title.toLowerCase().replace(/\s+/g, '-')}">{title}</TitleSectionSub
	>
	<p class="text-neutral-400">
		<slot />
	</p>
</li>

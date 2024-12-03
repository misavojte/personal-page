<script lang="ts">
	import TitleSectionSub from './TitleSectionSub.svelte';

	export let title: string;
	export let marginTop = false;
</script>

<li
	class="mb-2 {marginTop ? 'mt-4' : ''}"
	role="listitem"
	aria-labelledby="property-{title.toLowerCase().replace(/\s+/g, '-')}"
>
	<TitleSectionSub id="property-{title.toLowerCase().replace(/\s+/g, '-')}">{title}</TitleSectionSub
	>
	<p>
		<slot />
	</p>
</li>

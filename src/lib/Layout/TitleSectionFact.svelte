<script lang="ts">
	import { SECTION_FACT } from '../styles/typography';
	export let margin: boolean = true;
</script>

<h3 class="{SECTION_FACT} {margin ? 'mb-2' : ''}">
	<slot />
</h3>

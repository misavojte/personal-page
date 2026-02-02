<script lang="ts">
	import { HEADING_THREE } from '../styles/typography';
	export let id: string | undefined = undefined;
</script>

<h4 {id} class={HEADING_THREE}>
	<slot />
</h4>

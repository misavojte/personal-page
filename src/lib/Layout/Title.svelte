<script lang="ts">
	import { HEADING_ONE } from '../styles/typography';
	let className = '';
	export { className as class };
</script>

<h1 class="{HEADING_ONE} uppercase {className}">
	<slot></slot>
</h1>

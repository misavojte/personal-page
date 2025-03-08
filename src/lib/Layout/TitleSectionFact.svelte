<script lang="ts">
	export let margin: boolean = true;
</script>

<h3 class="text-xl font-semibold text-primary sm:text-2xl {margin ? 'mb-2' : ''}">
	<slot />
</h3>

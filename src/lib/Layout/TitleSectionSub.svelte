<script lang="ts">
	export let id: string | undefined = undefined;
</script>

<h4 {id} class="text-xl font-semibold text-neutral-800 dark:text-neutral-100">
	<slot />
</h4>

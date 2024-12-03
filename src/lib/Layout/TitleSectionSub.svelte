<script lang="ts">
	export let id: string | undefined = undefined;
</script>

<h4
	{id}
	class="text-lg font-semibold leading-snug sm:leading-snug dark:text-neutral-100 text-neutral-800 sm:text-lg"
>
	<slot />
</h4>

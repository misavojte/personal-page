<script lang="ts">
	let className = '';
	export { className as class };
</script>

<h1
	class="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-100 uppercase {className}"
>
	<slot></slot>
</h1>

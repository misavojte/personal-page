<script lang="ts">
	export let href: string;
	export let content: string;
</script>

<div class="flex gap-x-4 items-center w-full">
	<div class="w-6 h-6 inline-flex items-center justify-center text-primary">
		<slot />
	</div>
	<a
		{href}
		class="dark:text-neutral-100 text-neutral-800 text-md sm:text-lg underline hover:text-neutral-500 inline-flex leading-none dark:hover:text-neutral-300"
	>
		{content}
	</a>
</div>

<script lang="ts">
	import LL from '../i18n/i18n-svelte';

	export let item: {
		title: string;
		authorsShort: string;
		year: string;
		id: string;
		keywords: string[];
	};

	const currentLocale = LL;
</script>

<a href={`${item.id}`}>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<h3 class="text-lg font-bold">{item.title}</h3>
			<p class="text-sm text-gray-500">{item.year}</p>
		</header>
		<footer class="flex flex-row justify-between">
			<p class="text-sm text-gray-500">{item.authorsShort}</p>
			<p class="text-sm text-gray-500">{item.id}</p>
		</footer>
	</article>
</a>

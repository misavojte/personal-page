<script>
	import { Heading } from 'flowbite-svelte';
	import ButtonLink from './ButtonLink.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<section class="my-12">
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold"
		>{$LL.bibliography.item.links()}</Heading
	>
	<div class="inline-flex gap-4 justify-start items-start">
		<ButtonLink href="https://www.google.com">ResearchGate</ButtonLink>
		<ButtonLink href="https://www.google.com">Original source</ButtonLink>
	</div>
</section>

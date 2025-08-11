<script>
	import { socials } from './data/socials';
	import LL from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
</script>

<div class="py-4 sm:py-5 flex flex-col gap-1 items-center sm:items-start">
	<Button href={socials[0].href} size="lg">
		{socials[0].shortHref}
	</Button>
	<Button href={$LL.LINK('/contact/')} size="lg">
		{$LL.hero.contact()}
	</Button>
</div>

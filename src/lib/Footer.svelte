<script>
	import Branding from './Branding.svelte';
	import LL from '../i18n/i18n-svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer
	class="flex justify-center items-center p-6 gap-6 flex-col border-t border-neutral-200 dark:border-neutral-700 transition-all duration-300"
>
	<Branding />
	<p class="text-neutral-700 text-xs font-thin dark:text-neutral-300 transition-all duration-300">
		{$LL.footer.text()}
	</p>
</footer>

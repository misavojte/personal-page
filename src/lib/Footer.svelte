<script>
	import Branding from './Branding.svelte';
	import LL from '../i18n/i18n-svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer
	class="flex justify-center items-center p-6 gap-6 flex-col border-t border-neutral-200 dark:border-neutral-700"
>
	<Branding />
	<p class="text-gray-500 text-sm dark:text-neutral-300">
		{$LL.footer.text(currentYear)}
	</p>
</footer>

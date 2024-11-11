<script>
	import Branding from './Branding.svelte';
	import LL from '../i18n/i18n-svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer
	class="flex justify-center items-center p-6 gap-6 mt-20 flex-col border-t border-neutral-200 dark:border-neutral-800"
>
	<ContainerLarge>
		<div class="flex items-center justify-between gap-4 flex-wrap">
			<p class="text-neutral-500 text-sm dark:text-neutral-300">
				{$LL.footer.text(currentYear)}
			</p>
		</div>
	</ContainerLarge>
</footer>

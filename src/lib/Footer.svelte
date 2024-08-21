<script>
	import Branding from './Branding.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<footer class="flex justify-center items-center p-6 gap-6 flex-col border-t border-neutral-200">
	<Branding />
	<p class="text-neutral-700 text-xs font-thin">
		{$LL.footer.text()}
	</p>
</footer>

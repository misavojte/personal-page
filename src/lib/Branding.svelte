<script lang="ts">
	import LL from '../i18n/i18n-svelte';
</script>

<a class="flex gap-2 z-50 shrink-0 select-none items-center" href={$LL.LINK('/')}>
	<div
		class="text-sm logo font-bold text-blue-600 text-balance uppercase leading-none inline-flex items-center"
	>
		{$LL.branding.title()}
	</div>
</a>

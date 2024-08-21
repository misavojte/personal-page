<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import HeroImage from './HeroImage.svelte';
</script>

<div class="flex flex-col items-center justify-center gap-12">
	<HeroImage />
	<div class="flex flex-col items-center justify-center gap-2">
		<h1 class="text-5xl font-bold text-center text-neutral-700">
			{$LL.hero.title()}
		</h1>
		<p class="text-lg text-center text-neutral-700 font-thin">
			{$LL.hero.subtitle()}
		</p>
	</div>
</div>

<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
	import ButtonGitHub from './ButtonGitHub.svelte';
	import ButtonLinkedIn from './ButtonLinkedIn.svelte';
	import ButtonResearchGate from './ButtonResearchGate.svelte';
	import HeadingOne from './HeadingOne.svelte';
	import HeroImage from './HeroImage.svelte';
</script>

<div class="flex flex-col items-center justify-center gap-12">
	<HeroImage />
	<div
		class="flex flex-col items-center justify-center gap-2 text-neutral-700 dark:text-neutral-300 transition-all duration-300"
	>
		<HeadingOne>
			{$LL.hero.title()}
		</HeadingOne>
		<p class="text-lg text-center font-thin">
			{$LL.hero.subtitle()}
		</p>
	</div>
	<div class="flex gap-2">
		<ButtonResearchGate />
		<ButtonLinkedIn />
		<ButtonGitHub />
	</div>
</div>
